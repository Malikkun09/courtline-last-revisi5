import express from 'express';
import cors from 'cors';
import db, { updateVenueStatsTx } from './db.js';
import { requireAdmin, writeRateLimiter } from './middleware.js';
import {
  validateVenueStats,
  validateComment,
  validateCommentModeration,
  validateFeedback,
  validateUpdate,
  VALID_UPDATE_CATEGORIES,
} from './validators.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '64kb' }));

function formatVenueStats(stats) {
  return {
    rating: stats.rating,
    review_count: stats.review_count,
    review_total: stats.review_total,
    cleanliness_rating: stats.cleanliness_rating,
    court_condition_rating: stats.court_condition_rating,
    communication_rating: stats.communication_rating,
    updated_at: stats.updated_at,
  };
}

function formatUpdate(row) {
  return {
    id: row.id,
    slug: row.slug,
    category: row.category,
    title: row.title,
    summary: row.summary,
    content: row.content,
    cover_image: row.cover_image || '',
    valid_until: row.valid_until || null,
    terms: row.terms || '',
    cta_label: row.cta_label || '',
    cta_url: row.cta_url || '',
    source_label: row.source_label || 'Resmi Courtline',
    is_verified: Boolean(row.is_verified),
    status: row.status,
    is_featured: Boolean(row.is_featured),
    published_at: row.published_at,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function getUniqueSlug(baseSlug, excludeId = null) {
  let candidate = baseSlug;
  let counter = 1;
  while (true) {
    const existing = excludeId
      ? db.prepare('SELECT id FROM updates WHERE slug = ? AND id != ?').get(candidate, excludeId)
      : db.prepare('SELECT id FROM updates WHERE slug = ?').get(candidate);
    if (!existing) return candidate;
    counter += 1;
    candidate = `${baseSlug}-${counter}`;
  }
}

function getVenueStats(_req, res) {
  try {
    const stats = db.prepare('SELECT * FROM venue_stats WHERE id = 1').get();
    if (!stats) return res.status(404).json({ error: 'Venue stats not found' });
    res.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
    res.json(formatVenueStats(stats));
  } catch {
    res.status(500).json({ error: 'Failed to fetch venue stats' });
  }
}

function putVenueStats(req, res) {
  const validation = validateVenueStats(req.body);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.errors.join('; ') });
  }

  try {
    const current = db.prepare('SELECT * FROM venue_stats WHERE id = 1').get();
    const merged = {
      ...validation.data,
      cleanliness_rating:
        req.body.cleanliness_rating !== undefined
          ? validation.data.cleanliness_rating
          : current?.cleanliness_rating ?? null,
      court_condition_rating:
        req.body.court_condition_rating !== undefined
          ? validation.data.court_condition_rating
          : current?.court_condition_rating ?? null,
      communication_rating:
        req.body.communication_rating !== undefined
          ? validation.data.communication_rating
          : current?.communication_rating ?? null,
    };

    const stats = updateVenueStatsTx(merged, 'admin', 'manual_put');
    res.json(formatVenueStats(stats));
  } catch {
    res.status(500).json({ error: 'Failed to update venue stats' });
  }
}

function getReviews(_req, res) {
  try {
    const reviews = db
      .prepare(`
        SELECT id, source, name, message, court, rating, review_date, created_at, updated_at
        FROM reviews
        WHERE is_published = 1
        ORDER BY review_date DESC, created_at DESC
      `)
      .all();
    res.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
    res.json(reviews);
  } catch {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
}

function getComments(_req, res) {
  try {
    const comments = db
      .prepare(`
        SELECT id, name, message, created_at
        FROM comments
        WHERE status = 'approved'
        ORDER BY created_at DESC
      `)
      .all();
    res.json(comments);
  } catch {
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
}

function postComment(req, res) {
  const validation = validateComment(req.body);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.errors.join('; ') });
  }

  try {
    const result = db
      .prepare(`INSERT INTO comments (name, message, status) VALUES (?, ?, 'pending')`)
      .run(validation.data.name, validation.data.message);
    const comment = db
      .prepare('SELECT id, name, message, status, created_at FROM comments WHERE id = ?')
      .get(result.lastInsertRowid);
    res.status(201).json(comment);
  } catch {
    res.status(500).json({ error: 'Failed to create comment' });
  }
}

function postFeedback(req, res) {
  const validation = validateFeedback(req.body);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.errors.join('; ') });
  }

  try {
    const { name, email, subject, message } = validation.data;
    const result = db
      .prepare('INSERT INTO feedback (name, email, subject, message) VALUES (?, ?, ?, ?)')
      .run(name, email, subject, message);
    const fb = db.prepare('SELECT * FROM feedback WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(fb);
  } catch {
    res.status(500).json({ error: 'Failed to create feedback' });
  }
}

function getPublicUpdates(req, res) {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const includeExpired = req.query.include_expired === '1';

    const clauses = [`status = 'published'`];
    const params = [];

    if (category && category !== 'all') {
      if (!VALID_UPDATE_CATEGORIES.includes(category)) {
        return res.status(400).json({ error: 'Invalid category filter' });
      }
      clauses.push('category = ?');
      params.push(category);
    }

    if (!includeExpired) {
      clauses.push(`(valid_until IS NULL OR valid_until = '' OR valid_until >= date('now', 'localtime'))`);
    }

    const rows = db
      .prepare(`
        SELECT *
        FROM updates
        WHERE ${clauses.join(' AND ')}
        ORDER BY is_featured DESC, COALESCE(published_at, created_at) DESC, id DESC
      `)
      .all(...params);

    const meta = db
      .prepare(`SELECT MAX(updated_at) as last_updated FROM updates WHERE status = 'published'`)
      .get();

    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json({
      items: rows.map(formatUpdate),
      count: rows.length,
      last_updated: meta?.last_updated || null,
    });
  } catch {
    res.status(500).json({ error: 'Failed to fetch updates' });
  }
}

function getPublicUpdateById(req, res) {
  try {
    const param = String(req.params.idOrSlug || '').trim();
    const isNumeric = /^\d+$/.test(param);
    const row = isNumeric
      ? db.prepare(`SELECT * FROM updates WHERE id = ? AND status = 'published'`).get(Number(param))
      : db.prepare(`SELECT * FROM updates WHERE slug = ? AND status = 'published'`).get(param);

    if (!row) return res.status(404).json({ error: 'Update not found' });
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json(formatUpdate(row));
  } catch {
    res.status(500).json({ error: 'Failed to fetch update' });
  }
}

function getAdminUpdates(_req, res) {
  try {
    const rows = db
      .prepare(`
        SELECT * FROM updates
        ORDER BY updated_at DESC, id DESC
      `)
      .all();
    res.json(rows.map(formatUpdate));
  } catch {
    res.status(500).json({ error: 'Failed to fetch admin updates' });
  }
}

function createAdminUpdate(req, res) {
  const validation = validateUpdate(req.body);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.errors.join('; ') });
  }

  try {
    const d = validation.data;
    const uniqueSlug = getUniqueSlug(d.slug);
    const publishedAt = d.status === 'published' ? new Date().toISOString() : null;

    const result = db
      .prepare(`
        INSERT INTO updates (
          slug, category, title, summary, content, cover_image,
          valid_until, terms, cta_label, cta_url, source_label,
          is_verified, status, is_featured, published_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      `)
      .run(
        uniqueSlug,
        d.category,
        d.title,
        d.summary,
        d.content,
        d.cover_image,
        d.valid_until,
        d.terms,
        d.cta_label,
        d.cta_url,
        d.source_label,
        d.is_verified,
        d.status,
        d.is_featured,
        publishedAt,
      );

    const created = db.prepare('SELECT * FROM updates WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(formatUpdate(created));
  } catch {
    res.status(500).json({ error: 'Failed to create update' });
  }
}

function editAdminUpdate(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid update id' });
  }

  const existing = db.prepare('SELECT * FROM updates WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Update not found' });

  const validation = validateUpdate(req.body);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.errors.join('; ') });
  }

  try {
    const d = validation.data;
    const uniqueSlug = getUniqueSlug(d.slug, id);
    const publishedAt =
      d.status === 'published'
        ? existing.published_at || new Date().toISOString()
        : existing.published_at;

    db.prepare(`
      UPDATE updates SET
        slug = ?,
        category = ?,
        title = ?,
        summary = ?,
        content = ?,
        cover_image = ?,
        valid_until = ?,
        terms = ?,
        cta_label = ?,
        cta_url = ?,
        source_label = ?,
        is_verified = ?,
        status = ?,
        is_featured = ?,
        published_at = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      uniqueSlug,
      d.category,
      d.title,
      d.summary,
      d.content,
      d.cover_image,
      d.valid_until,
      d.terms,
      d.cta_label,
      d.cta_url,
      d.source_label,
      d.is_verified,
      d.status,
      d.is_featured,
      publishedAt,
      id,
    );

    const updated = db.prepare('SELECT * FROM updates WHERE id = ?').get(id);
    res.json(formatUpdate(updated));
  } catch {
    res.status(500).json({ error: 'Failed to update item' });
  }
}

function deleteAdminUpdate(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid update id' });
  }

  try {
    const info = db.prepare('DELETE FROM updates WHERE id = ?').run(id);
    if (!info.changes) return res.status(404).json({ error: 'Update not found' });
    res.json({ deleted: true, id });
  } catch {
    res.status(500).json({ error: 'Failed to delete update' });
  }
}

function getAdminComments(_req, res) {
  try {
    const comments = db
      .prepare('SELECT id, name, message, status, created_at FROM comments ORDER BY created_at DESC')
      .all();
    res.json(comments);
  } catch {
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
}

function patchAdminComment(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid comment id' });
  }

  const validation = validateCommentModeration(req.body);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.errors.join('; ') });
  }

  try {
    const info = db
      .prepare('UPDATE comments SET status = ? WHERE id = ?')
      .run(validation.data.status, id);
    if (!info.changes) return res.status(404).json({ error: 'Comment not found' });
    const comment = db
      .prepare('SELECT id, name, message, status, created_at FROM comments WHERE id = ?')
      .get(id);
    res.json(comment);
  } catch {
    res.status(500).json({ error: 'Failed to moderate comment' });
  }
}

function deleteAdminComment(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid comment id' });
  }

  try {
    const info = db.prepare('DELETE FROM comments WHERE id = ?').run(id);
    if (!info.changes) return res.status(404).json({ error: 'Comment not found' });
    res.json({ deleted: true, id });
  } catch {
    res.status(500).json({ error: 'Failed to delete comment' });
  }
}

function getAdminFeedback(_req, res) {
  try {
    const feedback = db.prepare('SELECT * FROM feedback ORDER BY created_at DESC').all();
    res.json(feedback);
  } catch {
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Public read endpoints
app.get('/api/venue_stats', getVenueStats);
app.get('/api/venue-stats', getVenueStats);
app.get('/api/reviews', getReviews);
app.get('/api/comments', getComments);
app.get('/api/updates', getPublicUpdates);
app.get('/api/updates/:idOrSlug', getPublicUpdateById);

// Public write endpoints — rate limited (3 req / 15 min per IP)
app.post('/api/comments', writeRateLimiter, postComment);
app.post('/api/feedback', writeRateLimiter, postFeedback);
app.post('/api/contact', writeRateLimiter, postFeedback);

// Admin endpoints — require Authorization: Bearer <ADMIN_API_KEY>
app.get('/api/admin/verify', requireAdmin, (_req, res) => res.json({ authenticated: true }));
app.put('/api/venue_stats', requireAdmin, putVenueStats);
app.put('/api/venue-stats', requireAdmin, putVenueStats);
app.get('/api/admin/updates', requireAdmin, getAdminUpdates);
app.post('/api/admin/updates', requireAdmin, createAdminUpdate);
app.put('/api/admin/updates/:id', requireAdmin, editAdminUpdate);
app.delete('/api/admin/updates/:id', requireAdmin, deleteAdminUpdate);
app.get('/api/admin/comments', requireAdmin, getAdminComments);
app.patch('/api/admin/comments/:id', requireAdmin, patchAdminComment);
app.delete('/api/admin/comments/:id', requireAdmin, deleteAdminComment);
app.get('/api/admin/feedback', requireAdmin, getAdminFeedback);
app.get('/api/feedback', requireAdmin, getAdminFeedback);

app.listen(PORT, () => {
  console.log(`Courtline API running on http://localhost:${PORT}`);
});
