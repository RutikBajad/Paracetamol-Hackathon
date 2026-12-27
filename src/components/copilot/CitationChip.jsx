import { Link2 } from 'lucide-react';

export default function CitationChip({ citation, onClick, active = false }) {
  if (!citation) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open source citation ${citation.label}`}
      aria-pressed={active}
      className={`inline-flex items-center gap-1 rounded border px-2 py-1 font-label text-label-sm transition-colors ${
        active
          ? 'border-secondary/70 bg-secondary/20 text-on-secondary-container'
          : 'border-secondary/30 bg-secondary/10 text-on-secondary-container hover:border-secondary/70'
      }`}
    >
      <Link2 size={12} aria-hidden="true" />
      {citation.label}
    </button>
  );
}
