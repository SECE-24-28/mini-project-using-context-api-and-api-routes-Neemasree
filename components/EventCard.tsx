"use client";
import { useState } from "react";
import { TechEvent } from "@/types";
import { useCountdown } from "@/hooks/useCountdown";
import { useRegistration } from "@/context/RegistrationContext";

export default function EventCard({ event }: { event: TechEvent }) {
  const { days, hours, minutes, seconds, expired } = useCountdown(event.date);
  const { register, isRegistered } = useRegistration();
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleRegister = async () => {
    if (!name || !email) return setMsg("All fields required.");
    if (isRegistered(event.id, email)) return setMsg("Already registered!");
    await register(event.id, name, email);
    setMsg("Registered successfully! 🎉");
    setName(""); setEmail("");
  };

  const badge = event.type === "hackathon"
    ? "bg-purple-100 text-purple-700"
    : "bg-blue-100 text-blue-700";

  return (
    <div className="border rounded-xl p-5 shadow-sm bg-white flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg">{event.title}</h2>
        <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${badge}`}>
          {event.type}
        </span>
      </div>
      <p className="text-gray-500 text-sm">{event.description}</p>
      <p className="text-gray-400 text-xs">📍 {event.location} · 📅 {new Date(event.date).toLocaleDateString()}</p>

      {expired ? (
        <p className="text-red-500 text-sm font-medium">Event has ended</p>
      ) : (
        <div className="flex gap-3 text-center">
          {[["Days", days], ["Hrs", hours], ["Min", minutes], ["Sec", seconds]].map(([label, val]) => (
            <div key={label as string} className="bg-gray-100 rounded-lg px-3 py-2 min-w-[52px]">
              <div className="text-xl font-bold">{String(val).padStart(2, "0")}</div>
              <div className="text-xs text-gray-400">{label}</div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => { setShowModal(true); setMsg(""); }}
        disabled={expired}
        className="mt-1 bg-indigo-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Register
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-xl flex flex-col gap-3">
            <h3 className="font-semibold text-lg">Register for {event.title}</h3>
            <input
              className="border rounded-lg px-3 py-2 text-sm"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="border rounded-lg px-3 py-2 text-sm"
              placeholder="Your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {msg && <p className="text-sm text-indigo-600">{msg}</p>}
            <div className="flex gap-2 mt-1">
              <button
                onClick={handleRegister}
                className="flex-1 bg-indigo-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-700"
              >
                Confirm
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border rounded-lg py-2 text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
