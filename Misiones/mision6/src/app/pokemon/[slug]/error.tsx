"use client";

import Link from "next/link";

export default function PokemonDetailError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="border border-border bg-surface p-8 sm:p-10">
      <h1 className="font-display text-2xl font-bold text-ink">
        Error al cargar la ficha del Pokémon
      </h1>
      <p className="mt-3 max-w-lg text-base text-ink-muted">
        No fue posible obtener los datos desde PokéAPI en este momento.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-md bg-brand px-4 py-2.5 text-base font-semibold text-white transition-colors duration-200 ease-out hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Reintentar
        </button>
        <Link
          href="/pokemon"
          className="text-base font-medium text-ink underline underline-offset-4 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Volver al catálogo
        </Link>
      </div>
    </div>
  );
}
