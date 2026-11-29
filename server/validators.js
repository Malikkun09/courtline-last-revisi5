const COMMENT_MAX_LENGTH = 500;
const FEEDBACK_MAX_LENGTH = 2000;

export const VALID_UPDATE_CATEGORIES = [
  'news',
  'promotion',
  'event',
  'community',
  'announcement',
  'operational',
];

export const VALID_UPDATE_STATUSES = ['draft', 'published', 'archived'];
export const VALID_COMMENT_STATUSES = ['pending', 'approved', 'rejected'];

function isSafeUrl(value) {
  if (!value) return true;
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function validateVenueStats(body) {
  const errors = [];
  const { rating, review_count, review_total } = body;

  if (rating == null || review_count == null) {
    return { ok: false, errors: ['rating and review_count are required'] };
  }

  const ratingNum = Number(rating);
  const reviewCountNum = Number(review_count);
  const reviewTotalNum = review_total == null ? 0 : Number(review_total);

  if (Number.isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5) {
    errors.push('rating must be between 0 and 5');
  }
  if (Number.isNaN(reviewCountNum) || reviewCountNum < 0 || !Number.isInteger(reviewCountNum)) {
    errors.push('review_count must be a non-negative integer');
  }
  if (Number.isNaN(reviewTotalNum) || reviewTotalNum < 0 || !Number.isInteger(reviewTotalNum)) {
    errors.push('review_total must be a non-negative integer');
  }

  const optionalRatings = [
    ['cleanliness_rating', body.cleanliness_rating],
    ['court_condition_rating', body.court_condition_rating],
    ['communication_rating', body.communication_rating],
  ];

  for (const [field, value] of optionalRatings) {
    if (value == null) continue;
    const num = Number(value);
    if (Number.isNaN(num) || num < 0 || num > 5) {
      errors.push(`${field} must be between 0 and 5`);
    }
  }

  if (errors.length) return { ok: false, errors };

  return {
    ok: true,
    data: {
      rating: ratingNum,
      review_count: reviewCountNum,
      review_total: reviewTotalNum,
      cleanliness_rating: body.cleanliness_rating == null ? null : Number(body.cleanliness_rating),
      court_condition_rating:
        body.court_condition_rating == null ? null : Number(body.court_condition_rating),
      communication_rating:
        body.communication_rating == null ? null : Number(body.communication_rating),
    },
  };
}

export function validateComment(body) {
  const errors = [];
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (!name) errors.push('Nama wajib diisi');
  if (name.length > 100) errors.push('Nama maksimal 100 karakter');
  if (!message) errors.push('Komentar wajib diisi');
  if (message.length > COMMENT_MAX_LENGTH) {
    errors.push(`Komentar maksimal ${COMMENT_MAX_LENGTH} karakter`);
  }

  if (errors.length) return { ok: false, errors };
  return { ok: true, data: { name, message } };
}

export function validateCommentModeration(body) {
  const status = typeof body?.status === 'string' ? body.status.trim() : '';
  if (!VALID_COMMENT_STATUSES.includes(status)) {
    return { ok: false, errors: [`status must be one of: ${VALID_COMMENT_STATUSES.join(', ')}`] };
  }
  return { ok: true, data: { status } };
}

export function validateFeedback(body) {
  const errors = [];
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (!name) errors.push('Nama wajib diisi');
  if (name.length > 100) errors.push('Nama maksimal 100 karakter');
  if (email && (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    errors.push('Format email tidak valid');
  }
  if (subject.length > 150) errors.push('Subjek maksimal 150 karakter');
  if (!message) errors.push('Pesan wajib diisi');
  if (message.length > FEEDBACK_MAX_LENGTH) {
    errors.push(`Pesan maksimal ${FEEDBACK_MAX_LENGTH} karakter`);
  }

  if (errors.length) return { ok: false, errors };
  return { ok: true, data: { name, email, subject, message } };
}

export function validateUpdate(body) {
  const errors = [];
  const category = typeof body?.category === 'string' ? body.category.trim() : '';
  const title = typeof body?.title === 'string' ? body.title.trim() : '';
  const summary = typeof body?.summary === 'string' ? body.summary.trim() : '';
  const content = typeof body?.content === 'string' ? body.content.trim() : '';
  const coverImage = typeof body?.cover_image === 'string' ? body.cover_image.trim() : '';
  const validUntilRaw = typeof body?.valid_until === 'string' ? body.valid_until.trim() : '';
  const terms = typeof body?.terms === 'string' ? body.terms.trim() : '';
  const ctaLabel = typeof body?.cta_label === 'string' ? body.cta_label.trim() : '';
  const ctaUrl = typeof body?.cta_url === 'string' ? body.cta_url.trim() : '';
  const sourceLabel =
    typeof body?.source_label === 'string' && body.source_label.trim()
      ? body.source_label.trim()
      : 'Resmi Courtline';
  const status =
    typeof body?.status === 'string' && body.status.trim() ? body.status.trim() : 'draft';
  const isFeatured = body?.is_featured ? 1 : 0;
  const isVerified = body?.is_verified === false || body?.is_verified === 0 ? 0 : 1;

  if (!VALID_UPDATE_CATEGORIES.includes(category)) {
    errors.push(`category must be one of: ${VALID_UPDATE_CATEGORIES.join(', ')}`);
  }
  if (title.length < 3 || title.length > 160) {
    errors.push('title must be between 3 and 160 characters');
  }
  if (summary.length < 5 || summary.length > 360) {
    errors.push('summary must be between 5 and 360 characters');
  }
  if (content.length < 5 || content.length > 8000) {
    errors.push('content must be between 5 and 8000 characters');
  }
  if (!isSafeUrl(coverImage)) {
    errors.push('cover_image must be a valid http(s) URL or relative path starting with /');
  }
  if (validUntilRaw && !/^\d{4}-\d{2}-\d{2}$/.test(validUntilRaw)) {
    errors.push('valid_until must use YYYY-MM-DD format');
  }
  if (terms.length > 2000) {
    errors.push('terms must be at most 2000 characters');
  }
  if (ctaLabel.length > 60) {
    errors.push('cta_label must be at most 60 characters');
  }
  if (!isSafeUrl(ctaUrl)) {
    errors.push('cta_url must be a valid http(s) URL or relative path starting with /');
  }
  if (sourceLabel.length > 80) {
    errors.push('source_label must be at most 80 characters');
  }
  if (!VALID_UPDATE_STATUSES.includes(status)) {
    errors.push(`status must be one of: ${VALID_UPDATE_STATUSES.join(', ')}`);
  }

  if (errors.length) return { ok: false, errors };

  const customSlug = typeof body?.slug === 'string' ? slugify(body.slug) : '';

  return {
    ok: true,
    data: {
      slug: customSlug || slugify(title) || `update-${Date.now()}`,
      category,
      title,
      summary,
      content,
      cover_image: coverImage,
      valid_until: validUntilRaw || null,
      terms,
      cta_label: ctaLabel,
      cta_url: ctaUrl,
      source_label: sourceLabel,
      is_verified: isVerified,
      status,
      is_featured: isFeatured,
    },
  };
}

export { COMMENT_MAX_LENGTH, FEEDBACK_MAX_LENGTH };
