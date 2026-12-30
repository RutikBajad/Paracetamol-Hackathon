import { Clock3 } from 'lucide-react';

export default function TimelineEmptyState({ title, description, children }) {
  return (
    <div className="flex min-h-44 flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-gutter-xl text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant">
        <Clock3 size={18} aria-hidden="true" />
      </span>
      <div className="max-w-md">
        <h3 className="font-headline text-title-md text-on-surface">{title}</h3>
        <p className="mt-1 font-body text-body-sm leading-5 text-on-surface-variant">{description}</p>
        {children}
      </div>
    </div>
  );
}
