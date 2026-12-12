export const MAX_TEAM_SIZE = 6;

export interface TeamMember {
  slug: string;
  id: number;
  name: string;
  sprite: string;
  types: string[];
  nickname: string;
  addedAt: string;
}

export interface NewTeamMemberInput {
  slug: string;
  id: number;
  name: string;
  sprite: string;
  types: string[];
  nickname: string;
}

const globalForTeam = globalThis as typeof globalThis & {
  __pokeTeam?: TeamMember[];
};

function getStore(): TeamMember[] {
  if (!globalForTeam.__pokeTeam) {
    globalForTeam.__pokeTeam = [];
  }
  return globalForTeam.__pokeTeam;
}

export function getTeam(): TeamMember[] {
  return [...getStore()];
}

export function getTeamMember(slug: string): TeamMember | null {
  const normalized = slug.trim().toLowerCase();
  return getStore().find((member) => member.slug === normalized) ?? null;
}

export function validateNewMember(
  body: unknown
): { ok: true; data: NewTeamMemberInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Los datos enviados no son válidos." };
  }

  const record = body as Record<string, unknown>;
  const slug =
    typeof record.slug === "string" ? record.slug.trim().toLowerCase() : "";
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    return { ok: false, error: "El identificador del Pokémon no es válido." };
  }

  if (
    typeof record.id !== "number" ||
    !Number.isInteger(record.id) ||
    record.id <= 0
  ) {
    return { ok: false, error: "El número de Pokédex debe ser entero positivo." };
  }

  const name = typeof record.name === "string" ? record.name.trim() : "";
  if (!name) {
    return { ok: false, error: "El nombre del Pokémon es obligatorio." };
  }

  const sprite = typeof record.sprite === "string" ? record.sprite.trim() : "";
  if (!sprite.startsWith("https://")) {
    return { ok: false, error: "La URL de imagen debe comenzar por https://." };
  }

  if (
    !Array.isArray(record.types) ||
    record.types.length === 0 ||
    record.types.length > 4 ||
    record.types.some((t) => typeof t !== "string" || t.trim() === "")
  ) {
    return { ok: false, error: "Los tipos del Pokémon no son válidos." };
  }

  let nickname = "";
  if (record.nickname !== undefined) {
    if (typeof record.nickname !== "string") {
      return { ok: false, error: "El apodo debe ser una cadena de texto." };
    }
    nickname = record.nickname.trim();
    if (nickname.length > 24) {
      return {
        ok: false,
        error: "El apodo no puede superar los 24 caracteres.",
      };
    }
  }

  return {
    ok: true,
    data: {
      slug,
      id: record.id,
      name,
      sprite,
      types: record.types.map((t) => t.trim()),
      nickname,
    },
  };
}

export function addTeamMember(
  input: NewTeamMemberInput
):
  | { ok: true; member: TeamMember }
  | { ok: false; status: 400 | 409; error: string } {
  const store = getStore();

  if (store.some((member) => member.slug === input.slug)) {
    return {
      ok: false,
      status: 409,
      error: `${input.name} ya forma parte de tu equipo.`,
    };
  }

  if (store.length >= MAX_TEAM_SIZE) {
    return {
      ok: false,
      status: 400,
      error: `Tu equipo ya tiene el máximo de ${MAX_TEAM_SIZE} Pokémon.`,
    };
  }

  const member: TeamMember = {
    ...input,
    addedAt: new Date().toISOString(),
  };

  store.push(member);
  return { ok: true, member };
}

export function removeTeamMember(slug: string): boolean {
  const normalized = slug.trim().toLowerCase();
  const store = getStore();
  const index = store.findIndex((member) => member.slug === normalized);

  if (index === -1) {
    return false;
  }

  store.splice(index, 1);
  return true;
}
