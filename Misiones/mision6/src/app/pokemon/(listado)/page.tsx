import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CatalogSearch from "@/components/CatalogSearch";
import { formatPokemonNumber, getPokemonList } from "@/lib/pokeapi";

export const metadata: Metadata = {
  title: "Catálogo de Kanto",
  description: "Listado completo de los 151 Pokémon de Kanto.",
};

const PAGE_SIZE = 24;

function buildCatalogHref(query: string, page: number): string {
  const params = new URLSearchParams();
  if (query) {
    params.set("q", query);
  }
  if (page > 1) {
    params.set("page", String(page));
  }
  const qs = params.toString();
  return qs ? `/pokemon?${qs}` : "/pokemon";
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const { q = "", page = "1" } = await searchParams;
  const normalizedQuery = q.trim().toLowerCase();

  const allPokemon = await getPokemonList(151);

  const filtered = normalizedQuery
    ? allPokemon.filter(
        (pokemon) =>
          pokemon.slug.includes(normalizedQuery) ||
          String(pokemon.id) === normalizedQuery
      )
    : allPokemon;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const parsedPage = Number.parseInt(page, 10);
  const currentPage =
    Number.isNaN(parsedPage) || parsedPage < 1
      ? 1
      : Math.min(parsedPage, totalPages);

  const start = (currentPage - 1) * PAGE_SIZE;
  const visiblePokemon = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
          Pokédex de Kanto
        </h1>
        <p className="max-w-2xl text-base text-ink-muted">
          Consulta cualquier ficha para ver sus tipos, medidas y estadísticas
          base antes de añadirlo a tu equipo.
        </p>
        <CatalogSearch initialQuery={normalizedQuery} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 text-sm text-ink-muted tabular-nums">
        <p>
          Mostrando {visiblePokemon.length} de {filtered.length} Pokémon
          {normalizedQuery ? ` para "${normalizedQuery}"` : ""}
        </p>
        <p>
          Página {currentPage} de {totalPages}
        </p>
      </div>

      {visiblePokemon.length === 0 ? (
        <div className="border border-border bg-surface p-8 text-center">
          <p className="text-base font-medium text-ink">
            No encontramos ningún Pokémon con ese criterio.
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Prueba con un nombre en inglés como &ldquo;pikachu&rdquo; o un número
            del 1 al 151.
          </p>
          <div className="mt-5">
            <Link
              href="/pokemon"
              className="inline-flex items-center justify-center rounded-md bg-brand px-4 py-2 text-base font-semibold text-white transition-colors duration-200 ease-out hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Ver todo el catálogo
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {visiblePokemon.map((pokemon) => (
            <Link
              key={pokemon.slug}
              href={`/pokemon/${pokemon.slug}`}
              className="group flex items-center justify-between gap-3 border-r border-b border-border bg-surface p-5 transition-colors duration-200 ease-out hover:bg-surface-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-medium text-ink-muted tabular-nums">
                  {formatPokemonNumber(pokemon.id)}
                </p>
                <p className="truncate text-base font-semibold text-ink transition-colors duration-200 ease-out group-hover:text-brand">
                  {pokemon.name}
                </p>
              </div>
              <Image
                src={pokemon.sprite}
                alt={pokemon.name}
                width={76}
                height={76}
                className="h-19 w-19 shrink-0 object-contain transition-transform duration-200 ease-out group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Paginación del catálogo"
          className="flex items-center justify-between border-t border-border pt-6"
        >
          {currentPage > 1 ? (
            <Link
              href={buildCatalogHref(normalizedQuery, currentPage - 1)}
              className="rounded-md border border-border bg-surface px-4 py-2 text-base font-medium text-ink transition-colors duration-200 ease-out hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Anterior
            </Link>
          ) : (
            <span className="rounded-md border border-border bg-surface-subtle px-4 py-2 text-base text-ink-muted">
              Anterior
            </span>
          )}

          {currentPage < totalPages ? (
            <Link
              href={buildCatalogHref(normalizedQuery, currentPage + 1)}
              className="rounded-md border border-border bg-surface px-4 py-2 text-base font-medium text-ink transition-colors duration-200 ease-out hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Siguiente
            </Link>
          ) : (
            <span className="rounded-md border border-border bg-surface-subtle px-4 py-2 text-base text-ink-muted">
              Siguiente
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
