import { FileSearch2 } from 'lucide-react';

export default function CopilotEmptyState({ title, description, children }) {
  return (
    <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-6 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant">
        <FileSearch2 size={19} aria-hidden="true" />
      </span>
      <div className="max-w-md">
        <h3 className="font-headline text-title-md text-on-surface">{title}</h3>
        <p className="mt-1 font-body text-body-sm leading-5 text-on-surface-variant">{description}</p>
        {children}
      </div>
    </div>
  );
}
