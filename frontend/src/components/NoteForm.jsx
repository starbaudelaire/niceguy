import { useState, useEffect } from 'react';

export default function NoteForm({ onSubmit, editNote, onCancelEdit, loading }) {
  const [judul, setJudul] = useState('');
  const [isi, setIsi] = useState('');

  useEffect(() => {
    if (editNote) {
      setJudul(editNote.judul);
      setIsi(editNote.isi);
    } else {
      setJudul('');
      setIsi('');
    }
  }, [editNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!judul.trim() || !isi.trim()) return;
    onSubmit({ judul: judul.trim(), isi: isi.trim() });
    if (!editNote) {
      setJudul('');
      setIsi('');
    }
  };

  const isEditing = !!editNote;

  return (
    <div className="bg-charcoal rounded-2xl p-6 md:p-8 shadow-xl border border-ink/10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-gold font-mono text-xs tracking-[0.2em] uppercase mb-1">
            {isEditing ? '— Edit Catatan' : '— Catatan Baru'}
          </p>
          <h2 className="font-display text-cream text-2xl font-semibold">
            {isEditing ? 'Perbarui Catatan' : 'Tulis Sesuatu'}
          </h2>
        </div>
        {isEditing && (
          <button
            onClick={onCancelEdit}
            className="text-cream/40 hover:text-cream transition-colors text-sm font-mono"
          >
            ✕ Batal
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-cream/50 text-xs font-mono tracking-widest uppercase mb-2">
            Judul
          </label>
          <input
            type="text"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            placeholder="Judul catatan..."
            className="w-full bg-ink/40 border border-cream/10 rounded-xl px-4 py-3 text-cream placeholder-cream/20 font-body text-sm focus:outline-none focus:border-sienna/60 focus:bg-ink/60 transition-all"
            maxLength={255}
            required
          />
        </div>

        <div>
          <label className="block text-cream/50 text-xs font-mono tracking-widest uppercase mb-2">
            Isi Catatan
          </label>
          <textarea
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
            placeholder="Tulis catatan kamu di sini..."
            rows={5}
            className="w-full bg-ink/40 border border-cream/10 rounded-xl px-4 py-3 text-cream placeholder-cream/20 font-body text-sm focus:outline-none focus:border-sienna/60 focus:bg-ink/60 transition-all resize-none leading-relaxed"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading || !judul.trim() || !isi.trim()}
          className="w-full bg-sienna hover:bg-sienna/80 disabled:bg-sienna/30 disabled:cursor-not-allowed text-cream font-body font-medium text-sm py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
              Menyimpan...
            </>
          ) : (
            <>
              {isEditing ? '✓ Simpan Perubahan' : '+ Tambah Catatan'}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
