"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface CatalogSearchProps {
  initialQuery: string;
}

export default function CatalogSearch({ initialQuery }: CatalogSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      router.push("/pokemon");
      return;
    }
    router.push(`/pokemon?q=${encodeURIComponent(trimmed)}`);
  }

  function handleClear() {
    setQuery("");
    router.push("/pokemon");
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row sm:items-center"
    >
      <label htmlFor="buscar-pokemon" className="sr-only">
        Buscar Pokémon por nombre o número
      </label>
      <input
        id="buscar-pokemon"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Buscar por nombre o número (ej. pikachu o 25)"
        className="w-full max-w-md rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      />
      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="cursor-pointer rounded-md bg-brand px-4 py-2.5 text-base font-semibold text-white transition-colors duration-200 ease-out hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Buscar
        </button>
        {initialQuery && (
          <button
            type="button"
            onClick={handleClear}
            className="cursor-pointer rounded-md border border-border bg-surface px-4 py-2.5 text-base font-medium text-ink transition-colors duration-200 ease-out hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Limpiar
          </button>
        )}
      </div>
    </form>
  );
}
