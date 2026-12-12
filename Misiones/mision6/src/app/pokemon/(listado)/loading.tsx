export default function CatalogLoading() {
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Cargando catálogo">
      <div className="space-y-3">
        <div className="h-9 w-64 rounded bg-surface-subtle motion-safe:animate-pulse" />
        <div className="h-5 w-96 max-w-full rounded bg-surface-subtle motion-safe:animate-pulse" />
      </div>

      <div className="grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className="flex h-28 items-center justify-between border-r border-b border-border bg-surface p-5"
          >
            <div className="space-y-2">
              <div className="h-4 w-12 rounded bg-surface-subtle motion-safe:animate-pulse" />
              <div className="h-5 w-24 rounded bg-surface-subtle motion-safe:animate-pulse" />
            </div>
            <div className="h-16 w-16 rounded bg-surface-subtle motion-safe:animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
