import type { Metadata } from "next";
import "./globals.css";
import { EventsProvider } from "@/context/EventsContext";
import { RegistrationProvider } from "@/context/RegistrationContext";

export const metadata: Metadata = {
  title: "Tech Event Tracker",
  description: "Track hackathons and workshops",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <EventsProvider>
          <RegistrationProvider>
            {children}
          </RegistrationProvider>
        </EventsProvider>
      </body>
    </html>
  );
}
