export default function ModelFailureFallback({
  image,
  imageAlt,
  onRetry,
  onReturn,
}) {
  return (
    <div className="relative flex h-full min-h-40 w-full items-center justify-center overflow-hidden bg-surface-container-lowest">
      <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="relative z-10 flex max-w-sm flex-col items-center gap-2 rounded-md border border-outline-variant bg-surface-container/95 p-4 text-center shadow-xl">
        <p className="font-label text-label-md text-on-surface">Interactive 3D is unavailable</p>
        <p className="font-body text-body-sm leading-5 text-on-surface-variant">
          This browser or device could not start WebGL. The 2D reference and chart context remain available.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" onClick={onRetry} className="rounded border border-primary/40 bg-primary-container px-3 py-1.5 font-label text-label-sm text-on-primary-container hover:opacity-90">
            Try 3D again
          </button>
          <button type="button" onClick={onReturn} className="rounded border border-outline-variant bg-surface-container-high px-3 py-1.5 font-label text-label-sm text-on-surface hover:border-primary/50">
            Use 2D reference
          </button>
        </div>
      </div>
    </div>
  );
}
