"use client";

import { days } from "@/data/days";
import type { Route } from "@/app/page";

export default function Home({
  onNavigate,
}: {
  onNavigate: (r: Route) => void;
}) {
  return (
    <div>
      {/* Header met verloop */}
      <header className="px-6 pt-12 pb-8 bg-gradient-to-b from-cream to-paper">
        <p className="text-xs tracking-[0.25em] uppercase text-muted mb-3">
          Noorwegen · Juni 2026
        </p>
        <h1 className="text-5xl font-serif font-medium leading-none mb-3">
          Onze reisgids
        </h1>
        <p className="text-base text-muted">
          14 dagen · Appelscha → Nordkapp → Lofoten · met de Peugeot 205
        </p>
      </header>

      <div className="px-4 pb-12 space-y-3">
        {/* Speciale cards eerst */}
        <Card
          icon={<IconBook />}
          iconBg="bg-amber-soft"
          iconColor="text-amber"
          kicker="Voor vertrek"
          title="De 205 — technisch handboek"
          description="Peugeot-specifieke pech-diagnose, checklist vóór vertrek, gereedschapslijst en SOS-nummers voor onderweg."
          onClick={() => onNavigate({ type: "peugeot" })}
        />

        <Card
          icon={<IconPeople />}
          iconBg="bg-sage-soft"
          iconColor="text-sage"
          kicker="De club"
          title="Noodcontacten van de groep"
          description="Wie is wie, en wie bel je als er wat gebeurt. Iedereen kan zijn eigen gegevens en die van zijn noodcontact invullen. Zichtbaar voor de hele groep."
          onClick={() => onNavigate({ type: "contacts" })}
        />

        <Card
          icon={<IconList />}
          iconBg="bg-amber-soft"
          iconColor="text-amber"
          kicker="Praktisch"
          title="Checklist & paklijst"
          description="Documenten, auto-uitrusting, kamperen, elektra en persoonlijk. Plus budget-overzicht en valuta-info voor alle landen."
          onClick={() => onNavigate({ type: "info" })}
        />

        {/* Separator */}
        <div className="py-4 flex items-center gap-3">
          <div className="flex-1 h-px bg-line" />
          <p className="text-xs tracking-[0.2em] uppercase text-muted">
            De 14 dagen
          </p>
          <div className="flex-1 h-px bg-line" />
        </div>

        {/* Dag-cards */}
        {days.map((d) => (
          <DayCard
            key={d.n}
            day={d}
            onClick={() => onNavigate({ type: "day", n: d.n })}
          />
        ))}

        <footer className="pt-8 pb-4 text-center">
          <p className="text-xs text-muted">Tot aan het einde van Europa</p>
        </footer>
      </div>
    </div>
  );
}

/* =========================== */

function Card({
  icon,
  iconBg,
  iconColor,
  kicker,
  title,
  description,
  onClick,
}: {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  kicker: string;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white rounded-2xl border border-line p-5 flex gap-4 shadow-card hover:shadow-md transition-shadow group"
    >
      <div
        className={`${iconBg} ${iconColor} w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-muted mb-1">{kicker}</p>
        <h3 className="font-serif text-2xl font-medium mb-2 leading-tight">
          {title}
        </h3>
        <p className="text-sm text-muted leading-relaxed">{description}</p>
      </div>
      <div className="text-muted self-center group-hover:text-ink transition-colors">
        <IconChevron />
      </div>
    </button>
  );
}

function DayCard({
  day,
  onClick,
}: {
  day: (typeof days)[number];
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white rounded-2xl border border-line overflow-hidden shadow-card hover:shadow-md transition-shadow group"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={day.image}
          alt={day.imageCredit || day.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1">
          <p className="text-[10px] font-medium tracking-widest uppercase text-ink">
            Dag {day.n}
          </p>
        </div>
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1">
          <p className="text-[11px] font-medium text-ink">
            {day.km} km · {day.drive}
          </p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs font-medium text-muted mb-1">{day.dayName}</p>
        <h3 className="font-serif text-2xl font-medium mb-2 leading-tight">
          {day.title}
        </h3>
        <p className="text-sm text-muted leading-relaxed">{day.subtitle}</p>
      </div>
    </button>
  );
}

/* Icons */
function IconBook() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}
function IconPeople() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function IconList() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}
function IconChevron() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
