export const API_BASE = (import.meta.env.VITE_API_BASE || '/api').replace(/\/$/, '');

export const API_ENDPOINTS = {
  health: `${API_BASE}/health`,
  venueStats: `${API_BASE}/venue_stats`,
  reviews: `${API_BASE}/reviews`,
  comments: `${API_BASE}/comments`,
  feedback: `${API_BASE}/feedback`,
  updates: `${API_BASE}/updates`,
  adminVerify: `${API_BASE}/admin/verify`,
  adminUpdates: `${API_BASE}/admin/updates`,
  adminComments: `${API_BASE}/admin/comments`,
  adminFeedback: `${API_BASE}/admin/feedback`,
};

export const PRODUCTION_API = 'https://courtline.malikfajar.me/api';
