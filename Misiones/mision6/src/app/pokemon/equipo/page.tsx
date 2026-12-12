import type { Metadata } from "next";
import TeamManager from "@/components/TeamManager";
import { getTeam, MAX_TEAM_SIZE } from "@/lib/team-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mi equipo",
  description: "Gestiona hasta seis Pokémon guardados en tu equipo de Kanto.",
};

export default function TeamPage() {
  const team = getTeam();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
          Mi equipo
        </h1>
        <p className="max-w-2xl text-base text-ink-muted">
          Guarda hasta seis Pokémon sin duplicados. Los datos viven en memoria en
          el servidor y se actualizan mediante el Route Handler propio.
        </p>
      </div>

      <TeamManager initialTeam={team} maxSize={MAX_TEAM_SIZE} />
    </div>
  );
}
