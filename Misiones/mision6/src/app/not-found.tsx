import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-lg space-y-6">
        <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
          Página no encontrada
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          La ruta que buscas no existe o ha cambiado de dirección. Puedes
          volver al catálogo para seguir explorando la Pokédex.
        </p>
        <div>
          <Link
            href="/pokemon"
            className="inline-flex items-center justify-center rounded-md bg-brand px-5 py-3 text-base font-semibold text-white transition-colors duration-200 ease-out hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Ir a la Pokédex
          </Link>
        </div>
      </div>
    </main>
  );
}
