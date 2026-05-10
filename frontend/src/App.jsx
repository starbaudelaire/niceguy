import { useState, useEffect, useCallback } from 'react';
import { notesApi } from './utils/api';
import NoteForm from './components/NoteForm';
import NoteCard from './components/NoteCard';
import DeleteModal from './components/DeleteModal';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState({ fetch: false, submit: false, delete: false });
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState('');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchNotes = useCallback(async () => {
    setLoading((l) => ({ ...l, fetch: true }));
    setError(null);
    try {
      const res = await notesApi.getAll();
      setNotes(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading((l) => ({ ...l, fetch: false }));
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleSubmit = async (data) => {
    setLoading((l) => ({ ...l, submit: true }));
    try {
      if (editNote) {
        const res = await notesApi.update(editNote.id, data);
        setNotes((prev) => prev.map((n) => (n.id === editNote.id ? res.data : n)));
        showToast('Catatan berhasil diperbarui ✓');
        setEditNote(null);
      } else {
        const res = await notesApi.create(data);
        setNotes((prev) => [res.data, ...prev]);
        showToast('Catatan berhasil ditambahkan ✓');
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading((l) => ({ ...l, submit: false }));
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setLoading((l) => ({ ...l, delete: true }));
    try {
      await notesApi.delete(deleteId);
      setNotes((prev) => prev.filter((n) => n.id !== deleteId));
      showToast('Catatan dihapus');
      setDeleteId(null);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading((l) => ({ ...l, delete: false }));
    }
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.judul.toLowerCase().includes(search.toLowerCase()) ||
      n.isi.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-cream grain relative">
      {/* Toast notification */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg font-mono text-sm animate-slide-in ${
            toast.type === 'error'
              ? 'bg-sienna text-cream'
              : 'bg-charcoal text-cream'
          }`}
        >
          {toast.message}
        </div>
      )}

      <DeleteModal
        isOpen={!!deleteId}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={loading.delete}
      />

      {/* Header */}
      <header className="border-b border-ink/8 bg-cream/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div>
            <p className="font-mono text-sienna text-[10px] tracking-[0.3em] uppercase">
              NIM: 123230137
            </p>
            <h1 className="font-display text-ink text-2xl font-bold italic">
              Catatan<span className="text-sienna">.</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-sage/20 text-sage font-mono text-xs px-3 py-1.5 rounded-full">
              {notes.length} catatan
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[380px,1fr] gap-8 items-start">

          {/* Sidebar: Form */}
          <div className="lg:sticky lg:top-24">
            <NoteForm
              onSubmit={handleSubmit}
              editNote={editNote}
              onCancelEdit={() => setEditNote(null)}
              loading={loading.submit}
            />

            {/* Tagline */}
            <div className="mt-6 px-1">
              <p className="font-display italic text-ink/30 text-sm leading-relaxed">
                "Pikiran yang ditulis adalah pikiran yang hidup."
              </p>
            </div>
          </div>

          {/* Main: Notes List */}
          <div>
            {/* Search */}
            <div className="mb-6">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari catatan..."
                className="w-full bg-white/60 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-body text-sm focus:outline-none focus:border-sienna/40 focus:bg-white/80 transition-all"
              />
            </div>

            {/* Error State */}
            {error && (
              <div className="bg-sienna/10 border border-sienna/20 text-sienna rounded-xl px-5 py-4 font-mono text-sm mb-6">
                ⚠ Gagal memuat catatan: {error}
                <button
                  onClick={fetchNotes}
                  className="ml-3 underline opacity-70 hover:opacity-100"
                >
                  Coba lagi
                </button>
              </div>
            )}

            {/* Loading State */}
            {loading.fetch && (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="w-8 h-8 border-2 border-ink/10 border-t-sienna rounded-full animate-spin" />
                <p className="font-mono text-ink/30 text-xs tracking-widest">MEMUAT...</p>
              </div>
            )}

            {/* Empty State */}
            {!loading.fetch && !error && filteredNotes.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="text-6xl mb-4 opacity-30">📄</div>
                <p className="font-display text-ink/40 text-xl italic mb-1">
                  {search ? 'Catatan tidak ditemukan' : 'Belum ada catatan'}
                </p>
                <p className="font-body text-ink/25 text-sm">
                  {search ? 'Coba kata kunci lain' : 'Mulai tulis sesuatu di sebelah kiri'}
                </p>
              </div>
            )}

            {/* Notes Grid */}
            {!loading.fetch && filteredNotes.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredNotes.map((note, i) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    index={i}
                    onEdit={(n) => {
                      setEditNote(n);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onDelete={(id) => setDeleteId(id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-ink/8 mt-16">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 flex flex-wrap gap-4 justify-between items-center">
          <p className="font-mono text-ink/25 text-xs">
            Tugas 3 TCC — Deployment PaaS GCP
          </p>
          <div className="flex gap-4 font-mono text-[10px] text-ink/20 uppercase tracking-wider">
            <span>Backend: Cloud Run</span>
            <span>·</span>
            <span>Frontend: App Engine</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
