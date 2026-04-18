"use client";

import { useState } from "react";
import { peugeot } from "@/data/peugeot";

type Section = "specs" | "check" | "tools" | "problems" | "sos";

export default function PeugeotView({ onHome }: { onHome: () => void }) {
  const [section, setSection] = useState<Section>("specs");
  const [openProblem, setOpenProblem] = useState<number | null>(null);

  return (
    <article className="tab-fade">
      <header className="px-6 pt-12 pb-8 bg-gradient-to-b from-amber-soft to-paper relative">
        <button
          onClick={onHome}
          className="absolute top-4 right-4 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-card"
          aria-label="Home"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </button>
        <p className="text-xs tracking-[0.25em] uppercase text-amber mb-2 font-medium">
          Technisch handboek
        </p>
        <h1 className="font-serif text-5xl font-medium mb-2">De 205</h1>
        <p className="text-sm text-muted max-w-md">
          Alles wat je onderweg moet weten: voorbereiding, gereedschap, diagnoses bij pech en SOS-nummers.
        </p>
      </header>

      {/* Section tabs */}
      <nav className="px-4 py-4 flex gap-2 overflow-x-auto border-b border-line sticky top-0 bg-paper z-10">
        <TabBtn active={section === "specs"} onClick={() => setSection("specs")}>Specs</TabBtn>
        <TabBtn active={section === "check"} onClick={() => setSection("check")}>Checklist</TabBtn>
        <TabBtn active={section === "tools"} onClick={() => setSection("tools")}>Gereedschap</TabBtn>
        <TabBtn active={section === "problems"} onClick={() => setSection("problems")}>Pech</TabBtn>
        <TabBtn active={section === "sos"} onClick={() => setSection("sos")}>SOS</TabBtn>
      </nav>

      <div className="px-4 py-6 space-y-4">
        {section === "specs" && (
          <div className="bg-white rounded-2xl border border-line shadow-card p-5 tab-fade">
            <h2 className="font-serif text-2xl mb-3">De machine</h2>
            <table className="w-full text-[15px]">
              <tbody>
                {peugeot.specs.map(([label, value], i) => (
                  <tr key={i} className={i > 0 ? "border-t border-line" : ""}>
                    <td className="py-2.5 text-muted">{label}</td>
                    <td className="py-2.5 text-right font-medium">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-muted italic leading-relaxed">
              Een bijna 40 jaar oude Fransman naar de Noordkaap. Licht, zuinig, rijdt als een karretje. Als je 'm goed voorbereidt, komt hij terug. Als je 'm half voorbereidt, kom jij terug met verhalen.
            </p>
          </div>
        )}

        {section === "check" && (
          <div className="bg-white rounded-2xl border border-line shadow-card p-5 tab-fade">
            <h2 className="font-serif text-2xl mb-1">{peugeot.prevention.title}</h2>
            <p className="text-sm text-muted mb-4">Minimaal 2 weken vóór vertrek doen. Laat twijfelgevallen door een garage checken.</p>
            <div className="space-y-3">
              {peugeot.prevention.checks.map((c, i) => (
                <div key={i} className="border-l-2 border-sage pl-4 py-1">
                  <p className="font-serif text-lg mb-1">{c.label}</p>
                  <p className="text-sm text-muted leading-relaxed">{c.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "tools" && (
          <div className="bg-white rounded-2xl border border-line shadow-card p-5 tab-fade">
            <h2 className="font-serif text-2xl mb-1">Gereedschapskist</h2>
            <p className="text-sm text-muted mb-4">Wat er achterin de 205 moet liggen. Verdeel over groepsleden.</p>
            <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2">
              {peugeot.toolkit.map((item, i) => (
                <li key={i} className="text-[15px] leading-relaxed flex gap-2">
                  <span className="text-amber flex-shrink-0">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {section === "problems" && (
          <div className="space-y-3 tab-fade">
            <div className="bg-white rounded-2xl border border-line shadow-card p-5">
              <h2 className="font-serif text-2xl mb-2">Pech onderweg</h2>
              <p className="text-sm text-muted">
                Tik op een probleem voor diagnose en fix. <span className="font-medium text-rust">Rood = stop direct.</span> Oranje = snel naar garage. Groen = ritje naar garage prima.
              </p>
            </div>
            {peugeot.problems.map((p, i) => (
              <button
                key={i}
                onClick={() => setOpenProblem(openProblem === i ? null : i)}
                className="w-full text-left bg-white rounded-2xl border border-line shadow-card overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="p-4 flex items-center gap-3">
                  <UrgencyDot urgency={p.urgency} />
                  <p className="flex-1 font-medium text-[15px]">{p.symptom}</p>
                  <svg
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                    className={`transition-transform ${openProblem === i ? "rotate-90" : ""} flex-shrink-0 text-muted`}
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
                {openProblem === i && (
                  <div className="px-4 pb-4 space-y-3 border-t border-line pt-3">
                    <div>
                      <p className="text-[10px] tracking-widest uppercase font-semibold text-muted mb-1">Mogelijke oorzaken</p>
                      <ul className="text-sm space-y-1">
                        {p.possibleCauses.map((c, j) => (
                          <li key={j} className="flex gap-2"><span className="text-amber">›</span><span>{c}</span></li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-widest uppercase font-semibold text-muted mb-1">Diagnose</p>
                      <p className="text-sm leading-relaxed">{p.diagnosis}</p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-widest uppercase font-semibold text-muted mb-1">Oplossing</p>
                      <p className="text-sm leading-relaxed">{p.fix}</p>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        )}

        {section === "sos" && (
          <div className="tab-fade space-y-3">
            <div className="bg-rust/10 border border-rust/30 rounded-2xl p-5">
              <p className="text-xs tracking-widest uppercase font-semibold text-rust mb-1">Bij pech</p>
              <p className="font-serif text-2xl mb-2">Eerst veilig parkeren</p>
              <p className="text-sm leading-relaxed">
                Warme jas aan (wordt koud), gevarendriehoek plaatsen (30m voor de auto buiten bebouwd gebied, 100m op de snelweg), veiligheidsvesten aan. Dán pas onderzoeken of bellen.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-line shadow-card p-5">
              <h2 className="font-serif text-2xl mb-4">Noodnummers</h2>
              <div className="space-y-4">
                {peugeot.emergency.map((e, i) => (
                  <div key={i} className="flex flex-col gap-1 pb-4 border-b last:border-0 border-line last:pb-0">
                    <p className="text-xs tracking-widest uppercase text-muted">{e.title}</p>
                    <a
                      href={`tel:${e.number.replace(/\s/g, "")}`}
                      className="font-mono text-lg text-rust"
                    >
                      {e.number}
                    </a>
                    <p className="text-xs text-muted">{e.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function TabBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-xs font-medium tracking-widest uppercase rounded-full whitespace-nowrap transition ${
        active
          ? "bg-ink text-paper"
          : "bg-white text-muted border border-line hover:border-ink/40"
      }`}
    >
      {children}
    </button>
  );
}

function UrgencyDot({ urgency }: { urgency: "laag" | "midden" | "hoog" }) {
  const color =
    urgency === "hoog"
      ? "bg-rust"
      : urgency === "midden"
      ? "bg-amber"
      : "bg-sage";
  return <span className={`w-2.5 h-2.5 rounded-full ${color} flex-shrink-0`} />;
}
