export type EventType = "hackathon" | "workshop";

export interface TechEvent {
  id: string;
  title: string;
  type: EventType;
  date: string;
  location: string;
  description: string;
}

export interface Registration {
  id: string;
  eventId: string;
  name: string;
  email: string;
}
