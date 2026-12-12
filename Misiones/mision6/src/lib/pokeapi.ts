const POKEAPI_BASE_URL =
  process.env.POKEAPI_BASE_URL ?? "https://pokeapi.co/api/v2/pokemon";

export interface PokemonSummary {
  id: number;
  slug: string;
  name: string;
  sprite: string;
}

export interface PokemonStat {
  name: string;
  label: string;
  value: number;
}

export interface PokemonDetail {
  id: number;
  slug: string;
  name: string;
  sprite: string;
  heightMeters: number;
  weightKg: number;
  types: string[];
  abilities: string[];
  stats: PokemonStat[];
}

const TYPE_LABELS_ES: Record<string, string> = {
  normal: "Normal",
  fire: "Fuego",
  water: "Agua",
  electric: "Eléctrico",
  grass: "Planta",
  ice: "Hielo",
  fighting: "Lucha",
  poison: "Veneno",
  ground: "Tierra",
  flying: "Volador",
  psychic: "Psíquico",
  bug: "Bicho",
  rock: "Roca",
  ghost: "Fantasma",
  dragon: "Dragón",
  dark: "Siniestro",
  steel: "Acero",
  fairy: "Hada",
};

const STAT_LABELS_ES: Record<string, string> = {
  hp: "PS",
  attack: "Ataque",
  defense: "Defensa",
  "special-attack": "At. Esp.",
  "special-defense": "Def. Esp.",
  speed: "Velocidad",
};

const FEATURED_SLUGS = [
  "bulbasaur",
  "charmander",
  "squirtle",
  "pikachu",
  "gengar",
  "dragonite",
];

export function formatPokemonName(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatPokemonNumber(id: number): string {
  return `#${String(id).padStart(3, "0")}`;
}

export function getOfficialArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

function extractIdFromUrl(url: string): number {
  const match = url.match(/\/pokemon\/(\d+)\/?$/);
  return match ? Number(match[1]) : 0;
}

interface RawListResponse {
  results: Array<{ name: string; url: string }>;
}

interface RawPokemonResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  types: Array<{ type: { name: string } }>;
  abilities: Array<{ ability: { name: string } }>;
  stats: Array<{ base_stat: number; stat: { name: string } }>;
}

export async function getPokemonList(limit = 151): Promise<PokemonSummary[]> {
  const response = await fetch(`${POKEAPI_BASE_URL}?limit=${limit}&offset=0`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Error al consultar PokéAPI (${response.status})`);
  }

  const data = (await response.json()) as RawListResponse;

  return data.results.map((item) => {
    const id = extractIdFromUrl(item.url);
    return {
      id,
      slug: item.name,
      name: formatPokemonName(item.name),
      sprite: getOfficialArtworkUrl(id),
    };
  });
}

export async function getFeaturedPokemon(): Promise<PokemonSummary[]> {
  const list = await getPokemonList(151);
  const bySlug = new Map(list.map((pokemon) => [pokemon.slug, pokemon]));

  return FEATURED_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (pokemon): pokemon is PokemonSummary => pokemon !== undefined
  );
}

export async function getPokemonBySlug(
  slug: string
): Promise<PokemonDetail | null> {
  const normalized = slug.trim().toLowerCase();
  if (!normalized || !/^[a-z0-9-]+$/.test(normalized)) {
    return null;
  }

  const response = await fetch(
    `${POKEAPI_BASE_URL}/${encodeURIComponent(normalized)}`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Error al cargar el Pokémon (${response.status})`);
  }

  const raw = (await response.json()) as RawPokemonResponse;
  const sprite =
    raw.sprites.other?.["official-artwork"]?.front_default ??
    raw.sprites.front_default ??
    getOfficialArtworkUrl(raw.id);

  return {
    id: raw.id,
    slug: raw.name,
    name: formatPokemonName(raw.name),
    sprite,
    heightMeters: raw.height / 10,
    weightKg: raw.weight / 10,
    types: raw.types.map(
      (entry) => TYPE_LABELS_ES[entry.type.name] ?? formatPokemonName(entry.type.name)
    ),
    abilities: raw.abilities.map((entry) =>
      formatPokemonName(entry.ability.name)
    ),
    stats: raw.stats.map((entry) => ({
      name: entry.stat.name,
      label: STAT_LABELS_ES[entry.stat.name] ?? entry.stat.name,
      value: entry.base_stat,
    })),
  };
}
