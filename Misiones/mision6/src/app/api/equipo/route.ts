import { NextResponse } from "next/server";
import {
  addTeamMember,
  getTeam,
  MAX_TEAM_SIZE,
  validateNewMember,
} from "@/lib/team-store";

export async function GET() {
  const team = getTeam();
  return NextResponse.json(
    {
      team,
      count: team.length,
      max: MAX_TEAM_SIZE,
    },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la petición no es un JSON válido." },
      { status: 400 }
    );
  }

  const validated = validateNewMember(body);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const result = addTeamMember(validated.data);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status }
    );
  }

  return NextResponse.json(
    {
      member: result.member,
      count: getTeam().length,
      max: MAX_TEAM_SIZE,
    },
    { status: 201 }
  );
}
