import { format, formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';

export default function NoteCard({ note, onEdit, onDelete, index }) {
  const tanggal = new Date(note.tanggal_dibuat);
  const tanggalFormatted = format(tanggal, 'd MMMM yyyy', { locale: id });
  const relativeTime = formatDistanceToNow(tanggal, { addSuffix: true, locale: id });

  const accentColors = [
    'border-l-sienna',
    'border-l-gold',
    'border-l-sage',
  ];
  const accent = accentColors[index % accentColors.length];

  return (
    <article
      className={`group bg-white/60 backdrop-blur-sm border border-ink/8 border-l-4 ${accent} rounded-2xl p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 animate-fade-up`}
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both', opacity: 0 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-display text-ink text-lg font-semibold leading-snug line-clamp-2 flex-1">
          {note.judul}
        </h3>
        <span className="font-mono text-ink/30 text-xs shrink-0 mt-1">
          #{String(note.id).padStart(3, '0')}
        </span>
      </div>

      {/* Body */}
      <p className="text-charcoal/70 font-body text-sm leading-relaxed line-clamp-4 mb-4">
        {note.isi}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-ink/8">
        <div>
          <p className="text-ink/50 font-mono text-xs">{tanggalFormatted}</p>
          <p className="text-ink/30 font-mono text-[10px] mt-0.5">{relativeTime}</p>
        </div>

        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onEdit(note)}
            className="bg-gold/15 hover:bg-gold/30 text-gold font-mono text-xs px-3 py-1.5 rounded-lg transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="bg-sienna/10 hover:bg-sienna/20 text-sienna font-mono text-xs px-3 py-1.5 rounded-lg transition-colors"
          >
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
}
