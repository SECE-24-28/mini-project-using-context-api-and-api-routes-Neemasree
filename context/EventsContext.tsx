"use client";
import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { TechEvent } from "@/types";

interface EventsContextType {
  events: TechEvent[];
  fetchEvents: () => Promise<void>;
  addEvent: (event: Omit<TechEvent, "id">) => Promise<void>;
}

const EventsContext = createContext<EventsContextType | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<TechEvent[]>([]);

  const fetchEvents = useCallback(async () => {
    const res = await fetch("/api/events");
    const data = await res.json();
    setEvents(data);
  }, []);

  const addEvent = useCallback(async (event: Omit<TechEvent, "id">) => {
    await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
    });
    await fetchEvents();
  }, [fetchEvents]);

  return (
    <EventsContext.Provider value={{ events, fetchEvents, addEvent }}>
      {children}
    </EventsContext.Provider>
  );
}

export const useEvents = () => {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error("useEvents must be used within EventsProvider");
  return ctx;
};
