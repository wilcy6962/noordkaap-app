"use client";

import { useState } from "react";
import { days } from "@/data/days";
import Home from "@/components/Home";
import DayView from "@/components/DayView";
import PeugeotView from "@/components/PeugeotView";
import ContactsView from "@/components/ContactsView";
import InfoView from "@/components/InfoView";

export type Route =
  | { type: "home" }
  | { type: "day"; n: number }
  | { type: "peugeot" }
  | { type: "contacts" }
  | { type: "info" };

export default function Page() {
  const [route, setRoute] = useState<Route>({ type: "home" });

  return (
    <main className="min-h-screen max-w-2xl mx-auto">
      {route.type === "home" && <Home onNavigate={setRoute} />}
      {route.type === "day" && (
        <DayView
          day={days[route.n - 1]}
          onHome={() => setRoute({ type: "home" })}
          onPrev={() =>
            setRoute({ type: "day", n: Math.max(1, route.n - 1) })
          }
          onNext={() =>
            setRoute({ type: "day", n: Math.min(14, route.n + 1) })
          }
        />
      )}
      {route.type === "peugeot" && (
        <PeugeotView onHome={() => setRoute({ type: "home" })} />
      )}
      {route.type === "contacts" && (
        <ContactsView onHome={() => setRoute({ type: "home" })} />
      )}
      {route.type === "info" && (
        <InfoView onHome={() => setRoute({ type: "home" })} />
      )}
    </main>
  );
}
