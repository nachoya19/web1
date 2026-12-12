import Link from "next/link";

export default function PokemonNotFound() {
  return (
    <div className="border border-border bg-surface p-8 sm:p-10">
      <div className="max-w-lg space-y-5">
        <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
          No encontramos ese Pokémon
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          El identificador o nombre indicado no existe en PokéAPI. Revisa la
          escritura o regresa al catálogo de Kanto.
        </p>
        <div>
          <Link
            href="/pokemon"
            className="inline-flex items-center justify-center rounded-md bg-brand px-5 py-3 text-base font-semibold text-white transition-colors duration-200 ease-out hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Volver al catálogo
          </Link>
        </div>
      </div>
    </div>
  );
}
