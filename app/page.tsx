"use client";
import { useEffect, useState } from "react";
import { useEvents } from "@/context/EventsContext";
import EventCard from "@/components/EventCard";
import AddEventForm from "@/components/AddEventForm";
import { EventType } from "@/types";

export default function Home() {
  const { events, fetchEvents } = useEvents();
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState<EventType | "all">("all");

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  const filtered = filter === "all" ? events : events.filter((e) => e.type === filter);

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">🚀 Tech Event Tracker</h1>
          <p className="text-gray-500 text-sm mt-1">Upcoming hackathons & workshops</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
        >
          + Add Event
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        {(["all", "hackathon", "workshop"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition ${
              filter === f
                ? "bg-indigo-600 text-white"
                : "bg-white border text-gray-600 hover:bg-gray-50"
            }`}
          >
            {f === "all" ? "All Events" : f === "hackathon" ? "🏆 Hackathons" : "🛠 Workshops"}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 mt-16">No events found. Add one!</p>
      ) : (
        <div className="grid gap-4">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}

      {showAdd && <AddEventForm onClose={() => { setShowAdd(false); fetchEvents(); }} />}
    </main>
  );
}
