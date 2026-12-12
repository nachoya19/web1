import Image from "next/image";
import Link from "next/link";
import { formatPokemonNumber, getFeaturedPokemon } from "@/lib/pokeapi";

export default async function HomePage() {
  const featured = await getFeaturedPokemon();

  return (
    <main>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-4xl space-y-6">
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
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            Destacados de Kanto
          </h2>
          <p className="text-sm text-ink-muted">
            Selecciona una ficha para revisar sus datos y añadirla a tu equipo.
          </p>
        </div>

        <div className="grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((pokemon) => (
            <Link
              key={pokemon.slug}
              href={`/pokemon/${pokemon.slug}`}
              className="group flex items-center justify-between gap-4 border-r border-b border-border bg-surface p-6 transition-colors duration-200 ease-out hover:bg-surface-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
            >
              <div className="space-y-1">
                <p className="text-sm font-medium text-ink-muted tabular-nums">
                  {formatPokemonNumber(pokemon.id)}
                </p>
                <p className="text-base font-semibold text-ink transition-colors duration-200 ease-out group-hover:text-brand">
                  {pokemon.name}
                </p>
              </div>
              <Image
                src={pokemon.sprite}
                alt={pokemon.name}
                width={88}
                height={88}
                className="h-22 w-22 shrink-0 object-contain transition-transform duration-200 ease-out group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
