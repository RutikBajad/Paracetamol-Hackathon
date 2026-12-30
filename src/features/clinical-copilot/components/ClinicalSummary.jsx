import { BookOpenCheck } from 'lucide-react';
import CitationChip from '../../../components/shared/CitationChip';

export default function ClinicalSummary({ sections, citations, selectedSectionId, onSectionSelect, onCitationClick }) {
  return (
    <section aria-labelledby="clinical-summary-title" className="rounded-lg border border-secondary/30 bg-surface-container">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-outline-variant px-gutter-lg py-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpenCheck className="text-secondary" size={18} aria-hidden="true" />
            <h2 id="clinical-summary-title" className="font-headline text-headline-md text-on-surface">Clinical summary</h2>
          </div>
          <p className="mt-1 font-body text-body-sm text-on-surface-variant">Static, source-linked demo text · not model-generated</p>
        </div>
        <span className="rounded-full border border-warning/30 bg-warning-container/30 px-2.5 py-1 font-label text-label-sm text-on-warning-container">
          Not clinically verified
        </span>
      </header>

      <nav aria-label="Summary section navigation" className="flex gap-2 overflow-x-auto border-b border-outline-variant p-gutter-md">
        {sections.map((section) => (
          <button
            key={section.id}
            type="button"
            aria-pressed={selectedSectionId === section.id}
            onClick={() => onSectionSelect(section.id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 font-label text-label-sm transition-colors ${
              selectedSectionId === section.id
                ? 'border-secondary/60 bg-secondary/20 text-on-secondary-container'
                : 'border-outline-variant text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {section.title}
          </button>
        ))}
      </nav>

      <div className="space-y-2 p-gutter-md">
        {sections.map((section) => (
          <article
            key={section.id}
            className={`rounded-md border p-3 transition-colors ${
              selectedSectionId === section.id
                ? 'border-secondary/40 bg-secondary/5'
                : 'border-outline-variant bg-surface-container-low'
            }`}
          >
            <h3 className="font-label text-label-md text-on-surface">{section.title}</h3>
            <p className="mt-1.5 font-body text-body-sm leading-6 text-on-surface-variant">{section.description}</p>
            {section.citationIds.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {section.citationIds.map((citationId) => (
                  <CitationChip
                    key={citationId}
                    citation={citations[citationId]}
                    onClick={() => onCitationClick(citationId)}
                  />
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
