import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import TeamActionForm from "@/components/TeamActionForm";
import { formatPokemonNumber, getPokemonBySlug } from "@/lib/pokeapi";
import { getTeam, getTeamMember, MAX_TEAM_SIZE } from "@/lib/team-store";

export const dynamic = "force-dynamic";

type DetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: DetailProps): Promise<Metadata> {
  const { slug } = await params;
  const pokemon = await getPokemonBySlug(slug);

  if (!pokemon) {
    return {
      title: "Pokémon no encontrado",
    };
  }

  return {
    title: `${pokemon.name} (${formatPokemonNumber(pokemon.id)})`,
    description: `Ficha de ${pokemon.name}: tipos ${pokemon.types.join(" / ")} y estadísticas base.`,
  };
}

export default async function PokemonDetailPage({ params }: DetailProps) {
  const { slug } = await params;
  const pokemon = await getPokemonBySlug(slug);

  if (!pokemon) {
    notFound();
  }

  const team = getTeam();
  const member = getTeamMember(pokemon.slug);

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/pokemon"
          className="inline-flex items-center text-base font-medium text-ink-muted transition-colors duration-200 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          ← Volver al catálogo
        </Link>
      </div>

      <article className="grid grid-cols-1 gap-10 border border-border bg-surface p-6 sm:p-10 lg:grid-cols-12">
        <div className="flex items-center justify-center bg-surface-subtle p-8 lg:col-span-5">
          <Image
            src={pokemon.sprite}
            alt={pokemon.name}
            width={320}
            height={320}
            priority
            className="h-64 w-64 object-contain sm:h-72 sm:w-72"
          />
        </div>

        <div className="space-y-8 lg:col-span-7">
          <div className="space-y-2 border-b border-border pb-6">
            <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
              {pokemon.name}
            </h1>
            <p className="text-base text-ink-muted tabular-nums">
              {formatPokemonNumber(pokemon.id)} · {pokemon.types.join(" / ")}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-6 border-b border-border pb-6 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-ink-muted">Altura</dt>
              <dd className="mt-1 text-base font-semibold text-ink tabular-nums">
                {pokemon.heightMeters.toFixed(1).replace(".", ",")} m
              </dd>
            </div>
            <div>
              <dt className="text-sm text-ink-muted">Peso</dt>
              <dd className="mt-1 text-base font-semibold text-ink tabular-nums">
                {pokemon.weightKg.toFixed(1).replace(".", ",")} kg
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-sm text-ink-muted">Habilidades</dt>
              <dd className="mt-1 text-base font-semibold text-ink">
                {pokemon.abilities.join(", ")}
              </dd>
            </div>
          </dl>

          <section aria-labelledby="stats-heading" className="space-y-4">
            <h2
              id="stats-heading"
              className="font-display text-2xl font-semibold tracking-tight text-ink"
            >
              Estadísticas base
            </h2>
            <ul className="space-y-3">
              {pokemon.stats.map((stat) => {
                const percentage = Math.min(100, Math.round((stat.value / 200) * 100));
                const isHigh = stat.value >= 100;

                return (
                  <li
                    key={stat.name}
                    className="grid grid-cols-[6rem_3rem_1fr] items-center gap-3"
                  >
                    <span className="text-sm text-ink-muted">{stat.label}</span>
                    <span className="text-right text-sm font-semibold text-ink tabular-nums">
                      {stat.value}
                    </span>
                    <div
                      className="h-2.5 w-full overflow-hidden rounded-full bg-surface-subtle"
                      role="progressbar"
                      aria-label={stat.label}
                      aria-valuenow={stat.value}
                      aria-valuemin={0}
                      aria-valuemax={200}
                    >
                      <div
                        className={`h-full rounded-full ${isHigh ? "bg-brand" : "bg-ink"}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <TeamActionForm
            pokemon={{
              slug: pokemon.slug,
              id: pokemon.id,
              name: pokemon.name,
              sprite: pokemon.sprite,
              types: pokemon.types,
            }}
            initialInTeam={Boolean(member)}
            initialNickname={member?.nickname ?? ""}
            initialTeamCount={team.length}
            maxTeamSize={MAX_TEAM_SIZE}
          />
        </div>
      </article>
    </div>
  );
}
