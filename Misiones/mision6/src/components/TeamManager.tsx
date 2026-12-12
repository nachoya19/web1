"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { TeamMember } from "@/lib/team-store";

interface TeamManagerProps {
  initialTeam: TeamMember[];
  maxSize: number;
}

export default function TeamManager({
  initialTeam,
  maxSize,
}: TeamManagerProps) {
  const router = useRouter();
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [removingSlug, setRemovingSlug] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleRefresh() {
    setError("");
    setStatusMessage("");
    setSyncing(true);

    try {
      const response = await fetch("/api/equipo");
      const data = (await response.json()) as {
        team?: TeamMember[];
        error?: string;
      };

      if (!response.ok || !data.team) {
        setError(data.error ?? "No se pudo sincronizar el equipo.");
        return;
      }

      setTeam(data.team);
      setStatusMessage("Equipo actualizado desde el servidor.");
    } catch {
      setError("Error de conexión al consultar tu equipo.");
    } finally {
      setSyncing(false);
    }
  }

  async function handleRemove(member: TeamMember) {
    setError("");
    setStatusMessage("");
    setRemovingSlug(member.slug);

    try {
      const response = await fetch(`/api/equipo/${member.slug}`, {
        method: "DELETE",
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? `No se pudo quitar a ${member.name}.`);
        return;
      }

      setTeam((prev) => prev.filter((item) => item.slug !== member.slug));
      setStatusMessage(`${member.name} ha salido de tu equipo.`);
      router.refresh();
    } catch {
      setError("Error de conexión al quitar el Pokémon.");
    } finally {
      setRemovingSlug(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <p className="text-base text-ink-muted tabular-nums">
          {team.length} / {maxSize} Pokémon en el equipo
        </p>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={syncing}
          className="cursor-pointer rounded-md border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors duration-200 ease-out hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {syncing ? "Sincronizando…" : "Sincronizar"}
        </button>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-brand">
          {error}
        </p>
      )}
      {statusMessage && (
        <p role="status" className="text-sm font-medium text-ink">
          {statusMessage}
        </p>
      )}

      {team.length === 0 ? (
        <div className="border border-border bg-surface p-8 sm:p-10">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            Tu equipo todavía está vacío
          </h2>
          <p className="mt-2 max-w-lg text-base text-ink-muted">
            Abre la ficha de cualquier Pokémon en el catálogo para añadirlo y
            asignarle un apodo opcional.
          </p>
          <div className="mt-6">
            <Link
              href="/pokemon"
              className="inline-flex items-center justify-center rounded-md bg-brand px-5 py-2.5 text-base font-semibold text-white transition-colors duration-200 ease-out hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Explorar el catálogo
            </Link>
          </div>
        </div>
      ) : (
        <ul className="grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <li
              key={member.slug}
              className="flex flex-col justify-between gap-6 border-r border-b border-border bg-surface p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-ink-muted tabular-nums">
                    #{String(member.id).padStart(3, "0")} · {member.types.join(" / ")}
                  </p>
                  <Link
                    href={`/pokemon/${member.slug}`}
                    className="block text-base font-semibold text-ink transition-colors duration-200 ease-out hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {member.name}
                  </Link>
                  {member.nickname && (
                    <p className="text-sm text-ink-muted">
                      Apodo: {member.nickname}
                    </p>
                  )}
                </div>
                <Image
                  src={member.sprite}
                  alt={member.name}
                  width={84}
                  height={84}
                  className="h-21 w-21 shrink-0 object-contain"
                />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-4">
                <Link
                  href={`/pokemon/${member.slug}`}
                  className="text-sm font-medium text-ink-muted underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Ver ficha
                </Link>
                <button
                  type="button"
                  onClick={() => handleRemove(member)}
                  disabled={removingSlug === member.slug}
                  className="cursor-pointer rounded-md border border-border bg-surface px-3.5 py-1.5 text-sm font-semibold text-ink transition-colors duration-200 ease-out hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {removingSlug === member.slug ? "Quitando…" : "Quitar"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
