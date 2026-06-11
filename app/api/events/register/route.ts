import { NextRequest, NextResponse } from "next/server";
import { Registration } from "@/types";

const registrations: Registration[] = [];

export async function POST(req: NextRequest) {
  const { eventId, name, email } = await req.json();
  const exists = registrations.find((r) => r.eventId === eventId && r.email === email);
  if (exists) {
    return NextResponse.json({ error: "Already registered" }, { status: 409 });
  }
  const reg: Registration = { id: Date.now().toString(), eventId, name, email };
  registrations.push(reg);
  return NextResponse.json(reg, { status: 201 });
}
