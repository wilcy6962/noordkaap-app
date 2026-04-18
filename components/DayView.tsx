"use client";

import type { Day } from "@/data/days";

export default function DayView({
  day,
  onHome,
  onPrev,
  onNext,
}: {
  day: Day;
  onHome: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <article className="tab-fade">
      {/* Hero foto */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={day.image}
          alt={day.imageCredit || day.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />

        <HomeButton onClick={onHome} />

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <p className="text-xs tracking-[0.2em] uppercase mb-2 opacity-90">
            Dag {day.n} · {day.dayName}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-tight mb-2">
            {day.title}
          </h1>
          <p className="text-sm opacity-90 max-w-md">{day.subtitle}</p>
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        {/* Prev/next */}
        <div className="flex gap-2">
          <button
            onClick={onPrev}
            disabled={day.n === 1}
            className="flex-1 py-3 px-4 rounded-xl bg-white border border-line text-sm font-medium text-ink disabled:opacity-40 disabled:cursor-not-allowed hover:border-ink/40 transition"
          >
            ← vorige dag
          </button>
          <button
            onClick={onNext}
            disabled={day.n === 14}
            className="flex-1 py-3 px-4 rounded-xl bg-white border border-line text-sm font-medium text-ink disabled:opacity-40 disabled:cursor-not-allowed hover:border-ink/40 transition"
          >
            volgende dag →
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Afstand" value={`${day.km} km`} />
          <Stat label="Rijtijd" value={day.drive} />
          <Stat label="Sleep" value={day.sleep.camping.price === "€0" ? "Thuis" : "Kamp/hotel"} />
        </div>

        {/* Route */}
        <Section icon={<IconMap />} iconBg="bg-sage-soft" iconColor="text-sage" title="Route">
          <p className="text-[15px] leading-relaxed">{day.route}</p>
        </Section>

        {/* Highlight */}
        <Section icon={<IconStar />} iconBg="bg-amber-soft" iconColor="text-amber" title="Wat ga je doen">
          <p className="text-[15px] leading-relaxed">{day.highlight}</p>
        </Section>

        {/* Slapen - 2 opties */}
        <Section icon={<IconBed />} iconBg="bg-sage-soft" iconColor="text-sage" title="Slapen">
          <div className="grid sm:grid-cols-2 gap-3">
            <PlaceCard
              kicker="Camping"
              name={day.sleep.camping.name}
              price={day.sleep.camping.price}
              note={day.sleep.camping.note}
              accent="sage"
            />
            <PlaceCard
              kicker="Hotel"
              name={day.sleep.hotel.name}
              price={day.sleep.hotel.price}
              note={day.sleep.hotel.note}
              accent="amber"
            />
          </div>
        </Section>

        {/* Eten - goedkoop + uitbundig */}
        <Section icon={<IconFork />} iconBg="bg-amber-soft" iconColor="text-amber" title="Eten & drinken">
          <div className="grid sm:grid-cols-2 gap-3">
            <PlaceCard
              kicker="Budget"
              name={day.food.budget.name}
              price={day.food.budget.price}
              note={day.food.budget.note}
              accent="sage"
            />
            <PlaceCard
              kicker="Uitpakken"
              name={day.food.splurge.name}
              price={day.food.splurge.price}
              note={day.food.splurge.note}
              accent="amber"
            />
          </div>
        </Section>

        {/* Tankstations */}
        <Section icon={<IconFuel />} iconBg="bg-sage-soft" iconColor="text-sage" title="Tanken onderweg">
          <ul className="space-y-2">
            {day.fuel.map((f, i) => (
              <li key={i} className="text-[15px] leading-relaxed flex gap-2">
                <span className="text-amber flex-shrink-0">›</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Tips */}
        <Section icon={<IconBulb />} iconBg="bg-amber-soft" iconColor="text-amber" title="Tips">
          <ul className="space-y-2">
            {day.tips.map((t, i) => (
              <li key={i} className="text-[15px] leading-relaxed flex gap-2">
                <span className="text-amber flex-shrink-0">›</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </article>
  );
}

/* Sub-components */

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border border-line rounded-xl p-3 text-center">
      <p className="text-[10px] tracking-widest uppercase text-muted mb-1">
        {label}
      </p>
      <p className="font-medium text-sm">{value}</p>
    </div>
  );
}

function Section({
  icon,
  iconBg,
  iconColor,
  title,
  children,
}: {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-2xl border border-line shadow-card overflow-hidden">
      <header className="flex items-center gap-3 px-5 pt-5 pb-3">
        <div
          className={`${iconBg} ${iconColor} w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0`}
        >
          {icon}
        </div>
        <h2 className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-ink">
          {title}
        </h2>
      </header>
      <div className="px-5 pb-5">{children}</div>
    </section>
  );
}

function PlaceCard({
  kicker,
  name,
  price,
  note,
  accent,
}: {
  kicker: string;
  name: string;
  price?: string;
  note?: string;
  accent: "sage" | "amber";
}) {
  const border = accent === "sage" ? "border-l-sage" : "border-l-amber";
  const kickerColor = accent === "sage" ? "text-sage" : "text-amber";
  return (
    <div className={`bg-cream rounded-xl p-4 border-l-4 ${border}`}>
      <p
        className={`text-[10px] tracking-widest uppercase font-semibold mb-1 ${kickerColor}`}
      >
        {kicker}
      </p>
      <p className="font-serif text-lg leading-tight mb-1">{name}</p>
      {price && (
        <p className="text-xs text-muted font-medium mb-1">{price}</p>
      )}
      {note && (
        <p className="text-xs text-muted leading-relaxed">{note}</p>
      )}
    </div>
  );
}

function HomeButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute top-4 right-4 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-card hover:bg-white transition"
      aria-label="Home"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    </button>
  );
}

/* Section Icons */
function IconMap() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
      <line x1="8" y1="2" x2="8" y2="18" />
      <line x1="16" y1="6" x2="16" y2="22" />
    </svg>
  );
}
function IconStar() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
function IconBed() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
    </svg>
  );
}
function IconFork() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  );
}
function IconFuel() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="22" x2="15" y2="22" />
      <line x1="4" y1="9" x2="14" y2="9" />
      <path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" />
      <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5" />
    </svg>
  );
}
function IconBulb() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </svg>
  );
}
