import { NextResponse } from "next/server";
import {
  getTeam,
  getTeamMember,
  MAX_TEAM_SIZE,
  removeTeamMember,
} from "@/lib/team-store";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const member = getTeamMember(slug);

  if (!member) {
    return NextResponse.json(
      { error: "Ese Pokémon no está en tu equipo." },
      { status: 404 }
    );
  }

  return NextResponse.json({ member }, { status: 200 });
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const normalizedSlug = slug.trim().toLowerCase();
  const removed = removeTeamMember(normalizedSlug);

  if (!removed) {
    return NextResponse.json(
      { error: "Ese Pokémon no está en tu equipo." },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      removed: normalizedSlug,
      count: getTeam().length,
      max: MAX_TEAM_SIZE,
    },
    { status: 200 }
  );
}
