import Link from "next/link";

export default function HomePage() {
  return (
    <main className="bg-surface">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl space-y-6">
          <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.03em] text-ink sm:text-6xl lg:text-7xl">
            Construye tu equipo de Kanto
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-ink-muted">
            Explora los 151 Pokémon originales desde PokéAPI, consulta sus
            estadísticas y guarda hasta seis integrantes con apodo.
          </p>
          <div>
            <Link
              href="/pokemon"
              className="inline-flex items-center justify-center rounded-md bg-brand px-6 py-3 text-base font-semibold text-white transition-colors duration-200 ease-out hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Explorar la Pokédex
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
