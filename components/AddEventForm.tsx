"use client";
import { useState } from "react";
import { useEvents } from "@/context/EventsContext";
import { EventType } from "@/types";

export default function AddEventForm({ onClose }: { onClose: () => void }) {
  const { addEvent } = useEvents();
  const [form, setForm] = useState({
    title: "", type: "hackathon" as EventType,
    date: "", location: "", description: "",
  });

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addEvent({ ...form, date: new Date(form.date).toISOString() });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <form onSubmit={submit} className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl flex flex-col gap-3">
        <h3 className="font-semibold text-lg">Add New Event</h3>
        <input name="title" required placeholder="Title" value={form.title} onChange={handle}
          className="border rounded-lg px-3 py-2 text-sm" />
        <select name="type" value={form.type} onChange={handle} className="border rounded-lg px-3 py-2 text-sm">
          <option value="hackathon">Hackathon</option>
          <option value="workshop">Workshop</option>
        </select>
        <input name="date" required type="datetime-local" value={form.date} onChange={handle}
          className="border rounded-lg px-3 py-2 text-sm" />
        <input name="location" required placeholder="Location" value={form.location} onChange={handle}
          className="border rounded-lg px-3 py-2 text-sm" />
        <textarea name="description" required placeholder="Description" value={form.description} onChange={handle}
          className="border rounded-lg px-3 py-2 text-sm resize-none" rows={3} />
        <div className="flex gap-2 mt-1">
          <button type="submit" className="flex-1 bg-indigo-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-700">
            Add Event
          </button>
          <button type="button" onClick={onClose} className="flex-1 border rounded-lg py-2 text-sm hover:bg-gray-50">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
