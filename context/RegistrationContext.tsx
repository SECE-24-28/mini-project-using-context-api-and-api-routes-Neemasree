"use client";
import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Registration } from "@/types";

interface RegistrationContextType {
  registrations: Registration[];
  register: (eventId: string, name: string, email: string) => Promise<void>;
  isRegistered: (eventId: string, email: string) => boolean;
}

const RegistrationContext = createContext<RegistrationContextType | null>(null);

export function RegistrationProvider({ children }: { children: ReactNode }) {
  const [registrations, setRegistrations] = useState<Registration[]>([]);

  const register = useCallback(async (eventId: string, name: string, email: string) => {
    const res = await fetch("/api/events/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventId, name, email }),
    });
    const data: Registration = await res.json();
    setRegistrations((prev) => [...prev, data]);
  }, []);

  const isRegistered = useCallback(
    (eventId: string, email: string) =>
      registrations.some((r) => r.eventId === eventId && r.email === email),
    [registrations]
  );

  return (
    <RegistrationContext.Provider value={{ registrations, register, isRegistered }}>
      {children}
    </RegistrationContext.Provider>
  );
}

export const useRegistration = () => {
  const ctx = useContext(RegistrationContext);
  if (!ctx) throw new Error("useRegistration must be used within RegistrationProvider");
  return ctx;
};
