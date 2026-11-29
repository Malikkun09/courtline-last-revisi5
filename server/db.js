import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { AYO_REVIEWS, AYO_VENUE_STATS } from './seed-reviews.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const db = new Database(join(__dirname, 'courtline.db'));

db.pragma('journal_mode = WAL');

function hasColumn(table, column) {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all();
  return cols.some((c) => c.name === column);
}

function runMigrations() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS feedback (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT DEFAULT '',
      subject TEXT DEFAULT '',
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS venue_stats (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      rating REAL NOT NULL,
      review_count INTEGER NOT NULL,
      review_total INTEGER NOT NULL DEFAULT 0,
      cleanliness_rating REAL,
      court_condition_rating REAL,
      communication_rating REAL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS venue_stats_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rating REAL NOT NULL,
      review_count INTEGER NOT NULL,
      review_total INTEGER NOT NULL,
      cleanliness_rating REAL,
      court_condition_rating REAL,
      communication_rating REAL,
      changed_by TEXT NOT NULL,
      change_reason TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source TEXT NOT NULL DEFAULT 'curated',
      name TEXT NOT NULL,
      message TEXT NOT NULL,
      court TEXT,
      rating INTEGER CHECK (rating IS NULL OR (rating BETWEEN 1 AND 5)),
      review_date DATE,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS updates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL CHECK (category IN ('news', 'promotion', 'event', 'community', 'announcement', 'operational')),
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      content TEXT NOT NULL,
      cover_image TEXT DEFAULT '',
      valid_until TEXT DEFAULT NULL,
      terms TEXT DEFAULT '',
      cta_label TEXT DEFAULT '',
      cta_url TEXT DEFAULT '',
      source_label TEXT NOT NULL DEFAULT 'Resmi Courtline',
      is_verified INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
      is_featured INTEGER NOT NULL DEFAULT 0,
      published_at DATETIME DEFAULT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  if (!hasColumn('comments', 'status')) {
    db.exec(`ALTER TABLE comments ADD COLUMN status TEXT NOT NULL DEFAULT 'pending'`);
    db.exec(`UPDATE comments SET status = 'approved'`);
  }

  db.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_reviews_name_date
    ON reviews(name, review_date);

    CREATE INDEX IF NOT EXISTS idx_updates_status_published
    ON updates(status, published_at DESC);

    CREATE INDEX IF NOT EXISTS idx_updates_category
    ON updates(category);
  `);

  const existingStats = db.prepare('SELECT id FROM venue_stats WHERE id = 1').get();
  if (!existingStats) {
    db.prepare(`
      INSERT INTO venue_stats (
        id, rating, review_count, review_total,
        cleanliness_rating, court_condition_rating, communication_rating
      ) VALUES (1, ?, ?, ?, ?, ?, ?)
    `).run(
      AYO_VENUE_STATS.rating,
      AYO_VENUE_STATS.review_count,
      AYO_VENUE_STATS.review_total,
      AYO_VENUE_STATS.cleanliness_rating,
      AYO_VENUE_STATS.court_condition_rating,
      AYO_VENUE_STATS.communication_rating,
    );
  }
}

function statsDiffer(current, next) {
  return (
    current.rating !== next.rating ||
    current.review_count !== next.review_count ||
    current.review_total !== next.review_total ||
    current.cleanliness_rating !== next.cleanliness_rating ||
    current.court_condition_rating !== next.court_condition_rating ||
    current.communication_rating !== next.communication_rating
  );
}

function syncAyoSnapshot() {
  const current = db.prepare('SELECT * FROM venue_stats WHERE id = 1').get();
  if (!current) return;

  if (statsDiffer(current, AYO_VENUE_STATS)) {
    updateVenueStatsTx(AYO_VENUE_STATS, 'ayo_snapshot', 'startup_sync');
  }

  const upsertReview = db.prepare(`
    INSERT INTO reviews (source, name, message, court, rating, review_date, is_published, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, 1, CURRENT_TIMESTAMP)
    ON CONFLICT(name, review_date) DO UPDATE SET
      source = excluded.source,
      message = excluded.message,
      court = excluded.court,
      rating = excluded.rating,
      is_published = 1,
      updated_at = CURRENT_TIMESTAMP
  `);

  const syncReviews = db.transaction((rows) => {
    for (const row of rows) {
      upsertReview.run(
        row.source,
        row.name,
        row.message,
        row.court,
        row.rating,
        row.review_date,
      );
    }
  });

  syncReviews(AYO_REVIEWS);
}

runMigrations();

const insertHistory = db.prepare(`
  INSERT INTO venue_stats_history (
    rating, review_count, review_total,
    cleanliness_rating, court_condition_rating, communication_rating,
    changed_by, change_reason
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

export const updateVenueStatsTx = db.transaction((data, changedBy, changeReason) => {
  const current = db.prepare('SELECT * FROM venue_stats WHERE id = 1').get();

  if (current) {
    insertHistory.run(
      current.rating,
      current.review_count,
      current.review_total,
      current.cleanliness_rating,
      current.court_condition_rating,
      current.communication_rating,
      changedBy,
      changeReason || 'pre_update_snapshot',
    );
  }

  db.prepare(`
    INSERT INTO venue_stats (
      id, rating, review_count, review_total,
      cleanliness_rating, court_condition_rating, communication_rating, updated_at
    ) VALUES (1, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(id) DO UPDATE SET
      rating = excluded.rating,
      review_count = excluded.review_count,
      review_total = excluded.review_total,
      cleanliness_rating = excluded.cleanliness_rating,
      court_condition_rating = excluded.court_condition_rating,
      communication_rating = excluded.communication_rating,
      updated_at = CURRENT_TIMESTAMP
  `).run(
    data.rating,
    data.review_count,
    data.review_total,
    data.cleanliness_rating,
    data.court_condition_rating,
    data.communication_rating,
  );

  const updated = db.prepare('SELECT * FROM venue_stats WHERE id = 1').get();
  insertHistory.run(
    updated.rating,
    updated.review_count,
    updated.review_total,
    updated.cleanliness_rating,
    updated.court_condition_rating,
    updated.communication_rating,
    changedBy,
    changeReason || 'post_update_snapshot',
  );

  return updated;
});

syncAyoSnapshot();

export default db;
