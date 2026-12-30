export default function PlaceholderPage({ title }) {
  return (
    <section
      aria-labelledby="placeholder-title"
      className="flex min-h-[320px] items-center justify-center rounded-lg border border-outline-variant bg-surface-container p-gutter-xl"
    >
      <div className="text-center">
        <h1 id="placeholder-title" className="font-headline text-headline-lg text-on-surface">
          {title}
        </h1>
        <span className="mt-gutter-md inline-flex rounded-full border border-primary/30 bg-primary-container px-3 py-1.5 font-label text-label-md text-on-primary-container">
          Implementation pending
        </span>
      </div>
    </section>
  );
}
