import Link from "next/link";

export default function PokemonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <nav aria-label="Secciones de Pokédex" className="flex items-center gap-6">
            <Link
              href="/pokemon"
              className="text-sm font-semibold text-ink transition-colors duration-200 ease-out hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Catálogo
            </Link>
            <Link
              href="/pokemon/equipo"
              className="text-sm font-semibold text-ink transition-colors duration-200 ease-out hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Mi equipo
            </Link>
          </nav>
          <p className="text-sm text-ink-muted">Región de Kanto · 151 especies</p>
        </div>
      </div>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {children}
      </main>
    </div>
  );
}
