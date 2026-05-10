export default function DeleteModal({ isOpen, onConfirm, onCancel, loading }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={onCancel}
      />
      <div className="relative bg-cream rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-ink/10 animate-fade-up">
        <div className="text-4xl mb-4">🗑️</div>
        <h3 className="font-display text-ink text-xl font-semibold mb-2">
          Hapus Catatan?
        </h3>
        <p className="text-charcoal/60 font-body text-sm mb-6">
          Catatan ini akan dihapus permanen dan tidak bisa dikembalikan.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 border border-ink/20 text-ink font-body text-sm py-2.5 rounded-xl hover:bg-dust transition-colors"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 bg-sienna hover:bg-sienna/80 disabled:opacity-50 text-cream font-body text-sm py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="inline-block w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
            ) : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
}
