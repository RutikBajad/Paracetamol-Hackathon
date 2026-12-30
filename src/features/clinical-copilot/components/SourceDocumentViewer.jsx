import { FileText, Quote } from 'lucide-react';
import CitationChip from '../../../components/shared/CitationChip';
import CopilotEmptyState from './CopilotEmptyState';

export default function SourceDocumentViewer({
  documents,
  citations,
  selectedDocumentId,
  selectedCitationId,
  onDocumentSelect,
  onCitationClick,
}) {
  const selectedDocument = documents.find((document) => document.id === selectedDocumentId);

  return (
    <section aria-labelledby="source-documents-title" className="rounded-lg border border-outline-variant bg-surface-container">
      <header className="flex items-start justify-between gap-3 border-b border-outline-variant px-gutter-lg py-4">
        <div>
          <h2 id="source-documents-title" className="font-headline text-headline-md text-on-surface">Source documents</h2>
          <p className="mt-1 font-body text-body-sm text-on-surface-variant">Synthetic excerpts · citation links are interactive</p>
        </div>
        <span className="shrink-0 rounded-full border border-outline-variant bg-surface-container-low px-2.5 py-1 font-label text-label-sm text-on-surface-variant">
          {documents.length} sources
        </span>
      </header>

      {documents.length === 0 ? (
        <div className="p-gutter-lg">
          <CopilotEmptyState
            title="No patient-specific source documents"
            description="This directory sample has no Copilot documents. Clinical details remain Not documented rather than being inferred."
          />
        </div>
      ) : (
        <>
          <div role="tablist" aria-label="Sample source documents" className="flex gap-2 overflow-x-auto border-b border-outline-variant p-gutter-md">
            {documents.map((document) => (
              <button
                key={document.id}
                type="button"
                role="tab"
                id={`source-tab-${document.id}`}
                aria-controls={`source-panel-${document.id}`}
                aria-selected={selectedDocumentId === document.id}
                onClick={() => onDocumentSelect(document.id)}
                className={`min-w-44 shrink-0 rounded border px-3 py-2 text-left transition-colors ${
                  selectedDocumentId === document.id
                    ? 'border-secondary/60 bg-secondary/15'
                    : 'border-outline-variant bg-surface-container-low hover:border-outline'
                }`}
              >
                <span className="block font-label text-label-sm text-on-surface">{document.shortLabel}</span>
                <span className="mt-1 block font-body text-body-sm text-on-surface-variant">{document.date}</span>
              </button>
            ))}
          </div>

          {selectedDocument && (
            <div
              role="tabpanel"
              id={`source-panel-${selectedDocument.id}`}
              aria-labelledby={`source-tab-${selectedDocument.id}`}
              className="max-h-[560px] overflow-y-auto p-gutter-lg"
            >
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-outline-variant pb-4">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-surface-container-high text-primary">
                    <FileText size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-headline text-title-md text-on-surface">{selectedDocument.title}</h3>
                    <p className="mt-1 font-body text-body-sm text-on-surface-variant">{selectedDocument.type} · {selectedDocument.date}</p>
                  </div>
                </div>
                <span className="rounded border border-outline-variant px-2 py-1 font-label text-label-sm text-on-surface-variant">{selectedDocument.page}</span>
              </div>

              <div className="space-y-5">
                {selectedDocument.sections.map((section) => (
                  <article
                    key={section.heading}
                    className={`rounded-md border p-3 ${
                      section.citationIds.includes(selectedCitationId)
                        ? 'border-secondary/60 bg-secondary/5'
                        : 'border-transparent bg-surface-container-low'
                    }`}
                  >
                    <h4 className="mb-2 font-label text-label-md text-on-surface">{section.heading}</h4>
                    {section.before && <p className="mb-2 font-body text-body-sm leading-6 text-on-surface-variant">{section.before}</p>}
                    <blockquote className="border-l-2 border-secondary pl-3 font-body text-body-sm leading-6 text-on-surface">
                      <Quote className="mb-1 inline text-secondary" size={13} aria-hidden="true" />
                      {' '}<mark className={`rounded px-0.5 ${
                        section.citationIds.includes(selectedCitationId)
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-primary-container/30 text-on-surface'
                      }`}>“{section.passage}”</mark>
                    </blockquote>
                    {section.after && <p className="mt-2 font-body text-body-sm leading-6 text-on-surface-variant">{section.after}</p>}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {section.citationIds.map((citationId) => (
                        <CitationChip
                          key={citationId}
                          citation={citations[citationId]}
                          active={selectedCitationId === citationId}
                          onClick={() => onCitationClick(citationId)}
                        />
                      ))}
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-4 font-body text-body-sm leading-5 text-on-surface-variant">
                Excerpts are fictional demonstration content and are not clinical records.
              </p>
            </div>
          )}
        </>
      )}
    </section>
  );
}
