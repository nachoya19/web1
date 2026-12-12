"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface TeamActionFormProps {
  pokemon: {
    slug: string;
    id: number;
    name: string;
    sprite: string;
    types: string[];
  };
  initialInTeam: boolean;
  initialNickname: string;
  initialTeamCount: number;
  maxTeamSize: number;
}

export default function TeamActionForm({
  pokemon,
  initialInTeam,
  initialNickname,
  initialTeamCount,
  maxTeamSize,
}: TeamActionFormProps) {
  const router = useRouter();
  const [inTeam, setInTeam] = useState(initialInTeam);
  const [savedNickname, setSavedNickname] = useState(initialNickname);
  const [nickname, setNickname] = useState("");
  const [teamCount, setTeamCount] = useState(initialTeamCount);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatusMessage("");
    setPending(true);

    try {
      const response = await fetch("/api/equipo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: pokemon.slug,
          id: pokemon.id,
          name: pokemon.name,
          sprite: pokemon.sprite,
          types: pokemon.types,
          nickname: nickname.trim(),
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        count?: number;
        member?: { nickname: string };
      };

      if (!response.ok) {
        setError(data.error ?? "No se pudo añadir el Pokémon al equipo.");
        return;
      }

      setInTeam(true);
      setSavedNickname(data.member?.nickname ?? "");
      setTeamCount(data.count ?? teamCount + 1);
      setNickname("");
      setStatusMessage(`${pokemon.name} se ha añadido a tu equipo.`);
      router.refresh();
    } catch {
      setError("Error de conexión al guardar en tu equipo.");
    } finally {
      setPending(false);
    }
  }

  async function handleRemove() {
    setError("");
    setStatusMessage("");
    setPending(true);

    try {
      const response = await fetch(`/api/equipo/${pokemon.slug}`, {
        method: "DELETE",
      });

      const data = (await response.json()) as {
        error?: string;
        count?: number;
      };

      if (!response.ok) {
        setError(data.error ?? "No se pudo quitar el Pokémon del equipo.");
        return;
      }

      setInTeam(false);
      setSavedNickname("");
      setTeamCount(data.count ?? Math.max(0, teamCount - 1));
      setStatusMessage(`${pokemon.name} ha salido de tu equipo.`);
      router.refresh();
    } catch {
      setError("Error de conexión al actualizar tu equipo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      aria-labelledby="equipo-heading"
      className="space-y-4 border-t border-border pt-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="equipo-heading"
          className="font-display text-2xl font-semibold tracking-tight text-ink"
        >
          Gestión de equipo
        </h2>
        <p className="text-sm text-ink-muted tabular-nums">
          {teamCount} / {maxTeamSize} plazas ocupadas
        </p>
      </div>

      {inTeam ? (
        <div className="space-y-4">
          <p className="text-base text-ink">
            {pokemon.name} forma parte de tu equipo
            {savedNickname ? ` con el apodo "${savedNickname}".` : "."}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleRemove}
              disabled={pending}
              className="cursor-pointer rounded-md border border-border bg-surface px-4 py-2.5 text-base font-semibold text-ink transition-colors duration-200 ease-out hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {pending ? "Quitando…" : "Quitar del equipo"}
            </button>
            <Link
              href="/pokemon/equipo"
              className="text-base font-medium text-brand underline underline-offset-4 hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Ver mi equipo
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleAdd} noValidate className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="apodo" className="block text-sm font-medium text-ink">
              Apodo (opcional)
            </label>
            <input
              id="apodo"
              name="nickname"
              type="text"
              maxLength={24}
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "equipo-error" : "apodo-ayuda"}
              placeholder={`Ej. ${pokemon.name} alfa`}
              className="w-full max-w-sm rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />
            <p id="apodo-ayuda" className="text-sm text-ink-muted">
              Máximo 24 caracteres.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={pending}
              className="cursor-pointer rounded-md bg-brand px-5 py-2.5 text-base font-semibold text-white transition-colors duration-200 ease-out hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {pending ? "Guardando…" : "Añadir al equipo"}
            </button>
            <Link
              href="/pokemon/equipo"
              className="text-base font-medium text-ink-muted underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Ir a mi equipo
            </Link>
          </div>
        </form>
      )}

      {error && (
        <p id="equipo-error" role="alert" className="text-sm font-medium text-brand">
          {error}
        </p>
      )}
      {statusMessage && (
        <p role="status" className="text-sm font-medium text-ink">
          {statusMessage}
        </p>
      )}
    </section>
  );
}
