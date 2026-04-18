"use client";

import { useEffect, useState } from "react";
import type { Contact } from "@/data/contacts-types";

export default function ContactsView({ onHome }: { onHome: () => void }) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load contacts on mount
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/contacts");
        const data = await res.json();
        if (data.contacts && data.contacts.length > 0) {
          setContacts(data.contacts);
        } else {
          // Fallback naar localStorage als server leeg is
          const local = localStorage.getItem("noordkaap-contacts");
          if (local) setContacts(JSON.parse(local));
        }
      } catch {
        const local = localStorage.getItem("noordkaap-contacts");
        if (local) setContacts(JSON.parse(local));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const saveContacts = async (updated: Contact[]) => {
    setContacts(updated);
    localStorage.setItem("noordkaap-contacts", JSON.stringify(updated));
    setSaving(true);
    try {
      await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contacts: updated }),
      });
    } catch {
      // Stil negeren — localStorage fallback is er al
    } finally {
      setSaving(false);
    }
  };

  const addContact = () => {
    const newContact: Contact = {
      id: Date.now().toString(),
      memberName: "",
      emergencyName: "",
      emergencyRelation: "",
      emergencyPhone: "",
      bloodType: "",
      allergies: "",
      notes: "",
      updatedAt: new Date().toISOString(),
    };
    const updated = [...contacts, newContact];
    saveContacts(updated);
    setEditingId(newContact.id);
  };

  const updateContact = (id: string, patch: Partial<Contact>) => {
    const updated = contacts.map((c) =>
      c.id === id ? { ...c, ...patch, updatedAt: new Date().toISOString() } : c
    );
    saveContacts(updated);
  };

  const removeContact = (id: string) => {
    if (!confirm("Echt verwijderen?")) return;
    const updated = contacts.filter((c) => c.id !== id);
    saveContacts(updated);
  };

  return (
    <article className="tab-fade">
      <header className="px-6 pt-12 pb-8 bg-gradient-to-b from-sage-soft to-paper relative">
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
        <p className="text-xs tracking-[0.25em] uppercase text-sage mb-2 font-medium">
          De Club
        </p>
        <h1 className="font-serif text-5xl font-medium mb-2">Noodcontacten</h1>
        <p className="text-sm text-muted max-w-md">
          Iedereen vult zijn eigen gegevens en noodcontact in. Zichtbaar voor de hele groep. Als er onderweg iets gebeurt, weet je wie je moet bellen.
        </p>
      </header>

      <div className="px-4 py-6 space-y-3">
        {loading && (
          <div className="bg-white rounded-2xl border border-line p-8 text-center">
            <p className="text-sm text-muted">Contacten laden…</p>
          </div>
        )}

        {!loading && contacts.length === 0 && (
          <div className="bg-white rounded-2xl border border-line p-8 text-center">
            <p className="font-serif text-xl mb-2">Nog geen contacten</p>
            <p className="text-sm text-muted mb-4">
              Voeg jezelf als eerste toe en laat anderen volgen.
            </p>
          </div>
        )}

        {!loading &&
          contacts.map((c) =>
            editingId === c.id ? (
              <ContactForm
                key={c.id}
                contact={c}
                onSave={(patch) => {
                  updateContact(c.id, patch);
                  setEditingId(null);
                }}
                onCancel={() => setEditingId(null)}
                onRemove={() => {
                  removeContact(c.id);
                  setEditingId(null);
                }}
              />
            ) : (
              <ContactCard
                key={c.id}
                contact={c}
                onEdit={() => setEditingId(c.id)}
              />
            )
          )}

        <button
          onClick={addContact}
          className="w-full mt-2 py-4 rounded-2xl border-2 border-dashed border-line hover:border-sage hover:bg-sage-soft/50 transition font-medium text-muted hover:text-sage"
        >
          + Voeg clublid toe
        </button>

        {saving && (
          <p className="text-xs text-center text-muted pt-2">Opslaan…</p>
        )}

        <div className="bg-amber-soft/50 border border-amber/30 rounded-2xl p-4 mt-6">
          <p className="text-xs tracking-widest uppercase font-semibold text-amber mb-1">
            Hoe het werkt
          </p>
          <p className="text-sm leading-relaxed text-ink">
            Elke wijziging wordt opgeslagen op de server en lokaal op je telefoon. Iedereen in de club ziet automatisch de laatste versie als de app wordt geopend.
          </p>
        </div>
      </div>
    </article>
  );
}

function ContactCard({
  contact,
  onEdit,
}: {
  contact: Contact;
  onEdit: () => void;
}) {
  const filled = contact.memberName && contact.emergencyPhone;
  return (
    <button
      onClick={onEdit}
      className="w-full text-left bg-white rounded-2xl border border-line shadow-card p-5 hover:shadow-md transition-shadow group"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="font-serif text-2xl font-medium leading-tight">
            {contact.memberName || "Naamloos clublid"}
          </p>
          {!filled && (
            <p className="text-xs text-amber mt-1">
              Nog niet volledig ingevuld — tik om aan te vullen
            </p>
          )}
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-muted group-hover:text-ink flex-shrink-0">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </div>

      {filled && (
        <>
          <div className="space-y-2 text-sm">
            <div className="flex gap-2">
              <span className="text-muted min-w-[90px]">Noodcontact</span>
              <span className="font-medium">
                {contact.emergencyName}
                {contact.emergencyRelation && (
                  <span className="text-muted font-normal">
                    {" "}· {contact.emergencyRelation}
                  </span>
                )}
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-muted min-w-[90px]">Telefoon</span>
              <a
                href={`tel:${contact.emergencyPhone.replace(/\s/g, "")}`}
                className="font-mono text-rust"
                onClick={(e) => e.stopPropagation()}
              >
                {contact.emergencyPhone}
              </a>
            </div>
            {contact.bloodType && (
              <div className="flex gap-2">
                <span className="text-muted min-w-[90px]">Bloedgroep</span>
                <span className="font-medium">{contact.bloodType}</span>
              </div>
            )}
            {contact.allergies && (
              <div className="flex gap-2">
                <span className="text-muted min-w-[90px]">Allergieën</span>
                <span>{contact.allergies}</span>
              </div>
            )}
            {contact.notes && (
              <div className="flex gap-2">
                <span className="text-muted min-w-[90px]">Notities</span>
                <span className="text-muted italic">{contact.notes}</span>
              </div>
            )}
          </div>
        </>
      )}
    </button>
  );
}

function ContactForm({
  contact,
  onSave,
  onCancel,
  onRemove,
}: {
  contact: Contact;
  onSave: (patch: Partial<Contact>) => void;
  onCancel: () => void;
  onRemove: () => void;
}) {
  const [draft, setDraft] = useState(contact);
  const update = (field: keyof Contact, value: string) =>
    setDraft({ ...draft, [field]: value });

  return (
    <div className="bg-white rounded-2xl border-2 border-sage shadow-card p-5 space-y-4">
      <Field
        label="Jouw naam"
        value={draft.memberName}
        onChange={(v) => update("memberName", v)}
        placeholder="bv. Jan de Vries"
      />
      <div className="grid grid-cols-2 gap-3">
        <Field
          label="Noodcontact naam"
          value={draft.emergencyName}
          onChange={(v) => update("emergencyName", v)}
          placeholder="bv. Marieke"
        />
        <Field
          label="Relatie"
          value={draft.emergencyRelation}
          onChange={(v) => update("emergencyRelation", v)}
          placeholder="partner, moeder..."
        />
      </div>
      <Field
        label="Telefoonnummer noodcontact"
        value={draft.emergencyPhone}
        onChange={(v) => update("emergencyPhone", v)}
        placeholder="+31 6 12 34 56 78"
        type="tel"
      />
      <div className="grid grid-cols-2 gap-3">
        <Field
          label="Bloedgroep (optioneel)"
          value={draft.bloodType || ""}
          onChange={(v) => update("bloodType", v)}
          placeholder="bv. O+"
        />
        <Field
          label="Allergieën (optioneel)"
          value={draft.allergies || ""}
          onChange={(v) => update("allergies", v)}
          placeholder="bv. penicilline"
        />
      </div>
      <Field
        label="Notities (medicatie etc)"
        value={draft.notes || ""}
        onChange={(v) => update("notes", v)}
        placeholder="bv. gebruikt dagelijks bloedverdunners"
      />

      <div className="flex gap-2 pt-2">
        <button
          onClick={() => onSave(draft)}
          className="flex-1 py-3 px-4 bg-sage text-white rounded-xl font-medium hover:bg-sage/90 transition"
        >
          Opslaan
        </button>
        <button
          onClick={onCancel}
          className="py-3 px-4 bg-white border border-line rounded-xl font-medium hover:border-ink/40 transition"
        >
          Annuleer
        </button>
        <button
          onClick={onRemove}
          className="py-3 px-4 bg-white border border-rust/30 text-rust rounded-xl font-medium hover:bg-rust/5 transition"
          aria-label="Verwijder"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-[10px] tracking-widest uppercase font-semibold text-muted block mb-1.5">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 bg-cream border border-line rounded-xl text-[15px] focus:outline-none focus:border-sage transition"
      />
    </label>
  );
}
