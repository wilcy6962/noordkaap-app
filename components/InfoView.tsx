"use client";

import { useState, useEffect } from "react";
import { info } from "@/data/info";

type Key = string;

export default function InfoView({ onHome }: { onHome: () => void }) {
  const [checked, setChecked] = useState<Set<Key>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem("noordkaap-checked");
    if (saved) setChecked(new Set(JSON.parse(saved)));
  }, []);

  const toggle = (key: Key) => {
    const next = new Set(checked);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setChecked(next);
    localStorage.setItem("noordkaap-checked", JSON.stringify([...next]));
  };

  const allItems = [
    ...info.documents.map((i) => `doc:${i}`),
    ...info.autoEssentials.map((i) => `auto:${i}`),
    ...info.packing.flatMap((g) => g.items.map((i) => `pack:${g.group}:${i}`)),
  ];
  const percent = Math.round((checked.size / allItems.length) * 100);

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
          Voor vertrek
        </p>
        <h1 className="font-serif text-5xl font-medium mb-2">Checklist</h1>
        <p className="text-sm text-muted max-w-md">
          Alles wat je vóór vertrek moet regelen en meenemen. Vinkjes worden lokaal op je telefoon opgeslagen.
        </p>
      </header>

      {/* Progress */}
      <div className="px-4 pt-6">
        <div className="bg-white rounded-2xl border border-line shadow-card p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="font-serif text-xl">Voortgang</p>
            <p className="font-mono text-sm text-muted">
              {checked.size} / {allItems.length}
            </p>
          </div>
          <div className="h-2 bg-cream rounded-full overflow-hidden">
            <div
              className="h-full bg-amber transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        <Section title="Documenten" icon="doc">
          {info.documents.map((item, i) => (
            <CheckItem
              key={i}
              checked={checked.has(`doc:${item}`)}
              onToggle={() => toggle(`doc:${item}`)}
              text={item}
            />
          ))}
        </Section>

        <Section title="Auto-uitrusting" icon="auto">
          {info.autoEssentials.map((item, i) => (
            <CheckItem
              key={i}
              checked={checked.has(`auto:${item}`)}
              onToggle={() => toggle(`auto:${item}`)}
              text={item}
            />
          ))}
        </Section>

        <div className="bg-white rounded-2xl border border-line shadow-card overflow-hidden">
          <header className="px-5 pt-5 pb-2">
            <h2 className="font-serif text-2xl">Paklijst</h2>
          </header>
          {info.packing.map((group) => (
            <div key={group.group} className="px-5 pb-4 pt-3">
              <p className="text-[10px] tracking-widest uppercase font-semibold text-muted mb-2">
                {group.group}
              </p>
              <div className="space-y-1.5">
                {group.items.map((item, i) => (
                  <CheckItem
                    key={i}
                    checked={checked.has(`pack:${group.group}:${item}`)}
                    onToggle={() => toggle(`pack:${group.group}:${item}`)}
                    text={item}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-line shadow-card p-5">
          <h2 className="font-serif text-2xl mb-3">Betalen</h2>
          <ul className="space-y-2">
            {info.payment.map((p, i) => (
              <li key={i} className="text-[15px] leading-relaxed flex gap-2">
                <span className="text-amber flex-shrink-0">›</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-line shadow-card p-5">
          <h2 className="font-serif text-2xl mb-3">Budget schatting</h2>
          <p className="text-xs text-muted mb-3">
            Gebaseerd op 4 personen. Pas aan naar eigen situatie.
          </p>
          <table className="w-full text-[15px]">
            <tbody>
              {info.budget.map((row, i) => {
                const isTotal = i >= info.budget.length - 2;
                const isDivider = i === info.budget.length - 2;
                return (
                  <tr
                    key={i}
                    className={`${isTotal ? "font-medium" : ""} ${
                      isDivider ? "border-t-2 border-ink/20" : "border-t border-line"
                    } ${i === 0 ? "!border-t-0" : ""}`}
                  >
                    <td
                      className={`py-2.5 ${
                        isTotal ? "text-ink" : "text-muted"
                      }`}
                    >
                      {row[0]}
                    </td>
                    <td className="py-2.5 text-right font-mono">{row[1]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </article>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl border border-line shadow-card p-5">
      <h2 className="font-serif text-2xl mb-3">{title}</h2>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function CheckItem({
  checked,
  onToggle,
  text,
}: {
  checked: boolean;
  onToggle: () => void;
  text: string;
}) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-cream transition text-left"
    >
      <div
        className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition ${
          checked
            ? "bg-sage border border-sage"
            : "bg-white border border-line"
        }`}
      >
        {checked && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      <span
        className={`text-[15px] transition ${
          checked ? "text-muted line-through" : "text-ink"
        }`}
      >
        {text}
      </span>
    </button>
  );
}
