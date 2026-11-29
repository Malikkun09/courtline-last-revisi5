import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  KeyRound,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { API_ENDPOINTS } from '../config/api';
import { formatDateId } from '../utils/formatDateId';

const SESSION_KEY = 'courtline_admin_token';

const CATEGORIES = [
  { value: 'promotion', label: 'Promo & Penawaran' },
  { value: 'event', label: 'Event & Turnamen' },
  { value: 'community', label: 'Komunitas & Mabar' },
  { value: 'news', label: 'Berita Terbaru' },
  { value: 'announcement', label: 'Pengumuman' },
  { value: 'operational', label: 'Info Operasional' },
];

const STATUSES = [
  { value: 'draft', label: 'Draft (Tersembunyi)' },
  { value: 'published', label: 'Published (Tampil di Web)' },
  { value: 'archived', label: 'Archived' },
];

const EMPTY_FORM = {
  category: 'promotion',
  title: '',
  summary: '',
  content: '',
  cover_image: '',
  valid_until: '',
  terms: '',
  cta_label: '',
  cta_url: '',
  source_label: 'Resmi Courtline',
  status: 'published',
  is_featured: false,
  is_verified: true,
};

export default function AdminUpdatesPage() {
  const [token, setToken] = useState(() => sessionStorage.getItem(SESSION_KEY) || '');
  const [tokenInput, setTokenInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  const [tab, setTab] = useState('updates');
  const [updates, setUpdates] = useState([]);
  const [comments, setComments] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [notice, setNotice] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const authHeaders = useCallback(
    (tk = token) => ({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${tk}`,
    }),
    [token],
  );

  const loadAll = useCallback(
    async (tk) => {
      setLoadingData(true);
      try {
        const headers = { Authorization: `Bearer ${tk}` };
        const [uRes, cRes, fRes] = await Promise.all([
          fetch(API_ENDPOINTS.adminUpdates, { headers }),
          fetch(API_ENDPOINTS.adminComments, { headers }),
          fetch(API_ENDPOINTS.adminFeedback, { headers }),
        ]);
        if (uRes.ok) setUpdates(await uRes.json());
        if (cRes.ok) setComments(await cRes.json());
        if (fRes.ok) setFeedback(await fRes.json());
      } finally {
        setLoadingData(false);
      }
    },
    [],
  );

  const verifyToken = useCallback(
    async (candidateToken) => {
      if (!candidateToken) return;
      setVerifying(true);
      setAuthError('');
      try {
        const res = await fetch(API_ENDPOINTS.adminVerify, {
          headers: { Authorization: `Bearer ${candidateToken}` },
        });
        if (res.ok) {
          setToken(candidateToken);
          sessionStorage.setItem(SESSION_KEY, candidateToken);
          setAuthenticated(true);
          loadAll(candidateToken);
        } else {
          const data = await res.json().catch(() => ({}));
          setAuthError(
            res.status === 503
              ? 'ADMIN_API_KEY belum dikonfigurasi pada environment server.'
              : data.error || 'Kunci admin tidak valid.',
          );
          sessionStorage.removeItem(SESSION_KEY);
          setAuthenticated(false);
        }
      } catch {
        setAuthError('Tidak dapat terhubung ke server API Courtline.');
      } finally {
        setVerifying(false);
      }
    },
    [loadAll],
  );

  useEffect(() => {
    if (token) verifyToken(token);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleLogin = (e) => {
    e.preventDefault();
    verifyToken(tokenInput.trim());
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setToken('');
    setTokenInput('');
    setAuthenticated(false);
  };

  const handleSaveUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    try {
      const url = editingId ? `${API_ENDPOINTS.adminUpdates}/${editingId}` : API_ENDPOINTS.adminUpdates;
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: authHeaders(),
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setNotice(editingId ? 'Pembaruan berhasil disimpan.' : 'Pembaruan baru berhasil dibuat.');
        setForm(EMPTY_FORM);
        setEditingId(null);
        await loadAll(token);
      } else {
        setNotice(`Gagal menyimpan: ${data.error || 'Periksa kembali input Anda.'}`);
      }
    } catch {
      setNotice('Terjadi kesalahan jaringan saat menyimpan.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      category: item.category,
      title: item.title,
      summary: item.summary,
      content: item.content,
      cover_image: item.cover_image || '',
      valid_until: item.valid_until || '',
      terms: item.terms || '',
      cta_label: item.cta_label || '',
      cta_url: item.cta_url || '',
      source_label: item.source_label || 'Resmi Courtline',
      status: item.status,
      is_featured: Boolean(item.is_featured),
      is_verified: Boolean(item.is_verified),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteUpdate = async (id) => {
    if (!window.confirm('Hapus pengumuman ini secara permanen?')) return;
    const res = await fetch(`${API_ENDPOINTS.adminUpdates}/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (res.ok) {
      setNotice('Pembaruan dihapus.');
      loadAll(token);
    }
  };

  const handleModerateComment = async (id, status) => {
    const res = await fetch(`${API_ENDPOINTS.adminComments}/${id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ status }),
    });
    if (res.ok) loadAll(token);
  };

  const handleDeleteComment = async (id) => {
    if (!window.confirm('Hapus komentar ini?')) return;
    const res = await fetch(`${API_ENDPOINTS.adminComments}/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (res.ok) loadAll(token);
  };

  return (
    <main className="min-h-screen bg-ivory-100 pb-20 pt-28 text-ink">
      <div className="container-court">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-obsidian-900/10 pb-6">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-court-700 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Kembali ke Beranda
            </Link>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
              Panel Kelola Konten Courtline
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Tambah atau perbarui promo, jadwal event, info komunitas, serta moderasi komentar
              secara langsung tanpa mengubah kode frontend.
            </p>
          </div>

          {authenticated && (
            <button type="button" onClick={handleLogout} className="btn-outline-dark px-5 py-2.5 text-xs">
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Keluar</span>
            </button>
          )}
        </div>

        {!authenticated ? (
          <div className="mx-auto max-w-md rounded-2xl border border-obsidian-900/15 bg-ivory-50 p-7 sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-obsidian-900 text-court-400">
              <KeyRound className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-ink">Masuk sebagai Admin</h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Masukkan <code className="rounded bg-ivory-200 px-1.5 py-0.5 text-xs">ADMIN_API_KEY</code>{' '}
              yang dikonfigurasi pada server backend Courtline.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-key" className="mb-1.5 block text-xs font-semibold text-ink">
                  Admin API Key
                </label>
                <input
                  id="admin-key"
                  type="password"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  required
                  placeholder="Masukkan kunci rahasia admin..."
                  className="w-full rounded-xl border border-obsidian-900/15 bg-white px-4 py-3 text-sm focus:border-court-600 focus:outline-none focus:ring-2 focus:ring-court-500/20"
                />
              </div>
              {authError && (
                <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  {authError}
                </p>
              )}
              <button type="submit" disabled={verifying} className="btn-dark w-full justify-center">
                {verifying ? 'Memverifikasi...' : 'Masuk ke Panel'}
              </button>
            </form>
          </div>
        ) : (
          <div>
            {/* Tabs */}
            <div className="mb-8 flex flex-wrap gap-2">
              {[
                { id: 'updates', label: `Info & Promo (${updates.length})` },
                { id: 'comments', label: `Moderasi Komentar (${comments.length})` },
                { id: 'feedback', label: `Pesan Masuk (${feedback.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                    tab === t.id
                      ? 'bg-obsidian-900 text-ivory-50'
                      : 'border border-obsidian-900/15 bg-ivory-50 text-ink-muted hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {notice && (
              <div className="mb-6 flex items-center justify-between rounded-xl border border-court-600/30 bg-court-50 px-4 py-3 text-sm text-court-900">
                <span>{notice}</span>
                <button type="button" onClick={() => setNotice('')} aria-label="Tutup notifikasi">
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {tab === 'updates' && (
              <div className="grid gap-8 lg:grid-cols-12">
                {/* Editor Form */}
                <form
                  onSubmit={handleSaveUpdate}
                  className="surface-light space-y-4 p-6 lg:col-span-5"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold">
                      {editingId ? 'Edit Pengumuman' : 'Buat Info / Promo Baru'}
                    </h2>
                    {editingId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setForm(EMPTY_FORM);
                        }}
                        className="text-xs font-semibold text-ink-muted hover:text-ink"
                      >
                        Batal Edit
                      </button>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Kategori</label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3 py-2.5 text-sm"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Status Publikasi</label>
                      <select
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                        className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3 py-2.5 text-sm"
                      >
                        {STATUSES.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold">Judul *</label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="Contoh: Promo Morning Rally Weekday"
                      className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold">Ringkasan Singkat *</label>
                    <textarea
                      rows={2}
                      required
                      value={form.summary}
                      onChange={(e) => setForm({ ...form, summary: e.target.value })}
                      placeholder="Ringkasan yang tampil di kartu beranda..."
                      className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold">Konten Lengkap *</label>
                    <textarea
                      rows={4}
                      required
                      value={form.content}
                      onChange={(e) => setForm({ ...form, content: e.target.value })}
                      placeholder="Detail lengkap promo, jadwal event, atau pengumuman..."
                      className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Berlaku Hingga (Opsional)
                      </label>
                      <input
                        type="date"
                        value={form.valid_until}
                        onChange={(e) => setForm({ ...form, valid_until: e.target.value })}
                        className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Sumber / Status</label>
                      <input
                        type="text"
                        value={form.source_label}
                        onChange={(e) => setForm({ ...form, source_label: e.target.value })}
                        className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold">
                      URL / Path Gambar Cover (Opsional)
                    </label>
                    <input
                      type="text"
                      value={form.cover_image}
                      onChange={(e) => setForm({ ...form, cover_image: e.target.value })}
                      placeholder="/images/fasilitas/sarana/courtline.jpg"
                      className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold">
                      Syarat &amp; Ketentuan (Opsional)
                    </label>
                    <textarea
                      rows={2}
                      value={form.terms}
                      onChange={(e) => setForm({ ...form, terms: e.target.value })}
                      placeholder="Ketentuan promo atau pendaftaran..."
                      className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Label CTA (Opsional)</label>
                      <input
                        type="text"
                        value={form.cta_label}
                        onChange={(e) => setForm({ ...form, cta_label: e.target.value })}
                        placeholder="Booking via AYO"
                        className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Tautan CTA (Opsional)</label>
                      <input
                        type="text"
                        value={form.cta_url}
                        onChange={(e) => setForm({ ...form, cta_url: e.target.value })}
                        placeholder="https://ayo.co.id/v/courtline"
                        className="w-full rounded-xl border border-obsidian-900/15 bg-white px-3 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs font-medium text-ink">
                    <input
                      type="checkbox"
                      checked={form.is_featured}
                      onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                      className="h-4 w-4 rounded border-obsidian-900/20 text-court-600"
                    />
                    Tampilkan paling atas (Featured)
                  </label>

                  <button type="submit" disabled={saving} className="btn-primary w-full justify-center">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>{saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Publikasikan'}</span>
                  </button>
                </form>

                {/* List of Existing Items */}
                <div className="space-y-4 lg:col-span-7">
                  {loadingData ? (
                    <p className="text-sm text-ink-muted">Memuat daftar pembaruan...</p>
                  ) : updates.length === 0 ? (
                    <div className="surface-light p-8 text-center">
                      <p className="font-display text-lg font-bold">Belum ada pengumuman tersimpan</p>
                      <p className="mt-1 text-sm text-ink-muted">
                        Gunakan formulir di sebelah kiri untuk menambahkan promo resmi, jadwal event,
                        atau pembaruan operasional.
                      </p>
                    </div>
                  ) : (
                    updates.map((item) => (
                      <article key={item.id} className="surface-light p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                              <span className="rounded-full bg-ivory-200 px-2.5 py-0.5 text-ink">
                                {item.category}
                              </span>
                              <span
                                className={`rounded-full px-2.5 py-0.5 ${
                                  item.status === 'published'
                                    ? 'bg-court-100 text-court-800'
                                    : 'bg-amber-100 text-amber-900'
                                }`}
                              >
                                {item.status}
                              </span>
                              {item.valid_until && (
                                <span className="text-ink-subtle">s/d {item.valid_until}</span>
                              )}
                            </div>
                            <h3 className="mt-2 font-display text-lg font-bold text-ink">
                              {item.title}
                            </h3>
                            <p className="mt-1 text-sm text-ink-muted">{item.summary}</p>
                            <p className="mt-2 font-mono text-[11px] text-ink-subtle">
                              Diperbarui: {formatDateId(item.updated_at)}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleEdit(item)}
                              aria-label={`Edit ${item.title}`}
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-obsidian-900/15 hover:bg-obsidian-900 hover:text-ivory-50"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteUpdate(item.id)}
                              aria-label={`Hapus ${item.title}`}
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-700 hover:bg-red-600 hover:text-white"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </div>
            )}

            {tab === 'comments' && (
              <div className="space-y-4">
                {comments.length === 0 ? (
                  <p className="text-sm text-ink-muted">Belum ada komentar pengunjung.</p>
                ) : (
                  comments.map((c) => (
                    <div key={c.id} className="surface-light flex flex-wrap items-start justify-between gap-4 p-5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold">{c.name}</span>
                          <span className="rounded-full bg-ivory-200 px-2.5 py-0.5 font-mono text-[10px] uppercase">
                            {c.status}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-ink-muted">{c.message}</p>
                        <p className="mt-1 font-mono text-[11px] text-ink-subtle">
                          {formatDateId(c.created_at)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {c.status !== 'approved' && (
                          <button
                            type="button"
                            onClick={() => handleModerateComment(c.id, 'approved')}
                            className="inline-flex items-center gap-1 rounded-full bg-court-600 px-3.5 py-1.5 text-xs font-semibold text-white"
                          >
                            <Check className="h-3.5 w-3.5" /> Setujui
                          </button>
                        )}
                        {c.status !== 'rejected' && (
                          <button
                            type="button"
                            onClick={() => handleModerateComment(c.id, 'rejected')}
                            className="rounded-full border border-obsidian-900/15 px-3.5 py-1.5 text-xs font-semibold text-ink-muted"
                          >
                            Tolak
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteComment(c.id)}
                          aria-label="Hapus komentar"
                          className="rounded-full border border-red-200 p-1.5 text-red-700 hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === 'feedback' && (
              <div className="space-y-4">
                {feedback.length === 0 ? (
                  <p className="text-sm text-ink-muted">Belum ada pesan atau saran masuk.</p>
                ) : (
                  feedback.map((f) => (
                    <div key={f.id} className="surface-light p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-bold text-ink">
                          {f.name}{' '}
                          {f.email && <span className="font-normal text-ink-muted">({f.email})</span>}
                        </p>
                        <span className="font-mono text-[11px] text-ink-subtle">
                          {formatDateId(f.created_at)}
                        </span>
                      </div>
                      {f.subject && (
                        <p className="mt-1 text-xs font-semibold text-court-700">{f.subject}</p>
                      )}
                      <p className="mt-2 whitespace-pre-line text-sm text-ink-muted">{f.message}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
