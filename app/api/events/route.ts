import { NextRequest, NextResponse } from "next/server";
import { TechEvent } from "@/types";

// In-memory store (replace with DB in production)
const events: TechEvent[] = [
  {
    id: "1",
    title: "AWS Global Hackathon 2025",
    type: "hackathon",
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    location: "Online",
    description: "Build innovative cloud solutions in 48 hours.",
  },
  {
    id: "2",
    title: "Next.js Advanced Workshop",
    type: "workshop",
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    location: "Bangalore, India",
    description: "Deep dive into App Router, Server Components, and more.",
  },
];

export async function GET() {
  return NextResponse.json(events);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const newEvent: TechEvent = { ...body, id: Date.now().toString() };
  events.push(newEvent);
  return NextResponse.json(newEvent, { status: 201 });
}
