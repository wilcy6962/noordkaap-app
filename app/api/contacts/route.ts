import { NextResponse } from "next/server";
import type { Contact } from "@/data/contacts-types";

// Gedeelde opslag voor noodcontacten.
// - Als Vercel KV is geconfigureerd (KV_REST_API_URL + KV_REST_API_TOKEN env vars),
//   wordt deze gebruikt zodat data persistent is en gedeeld tussen alle clubleden.
// - Anders: in-memory fallback (reset bij elke serverless cold start).
//   Geschikt voor lokaal draaien.

const KV_KEY = "noordkaap:contacts";

let memoryStore: Contact[] = [];

const isKvEnabled = () =>
  !!process.env.KV_REST_API_URL && !!process.env.KV_REST_API_TOKEN;

async function loadContacts(): Promise<Contact[]> {
  if (isKvEnabled()) {
    try {
      const { kv } = await import("@vercel/kv");
      const data = await kv.get<Contact[]>(KV_KEY);
      return data ?? [];
    } catch (e) {
      console.error("KV load failed", e);
      return memoryStore;
    }
  }
  return memoryStore;
}

async function saveContacts(contacts: Contact[]): Promise<void> {
  memoryStore = contacts;
  if (isKvEnabled()) {
    try {
      const { kv } = await import("@vercel/kv");
      await kv.set(KV_KEY, contacts);
    } catch (e) {
      console.error("KV save failed", e);
    }
  }
}

export async function GET() {
  const contacts = await loadContacts();
  return NextResponse.json({ contacts, kv: isKvEnabled() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!Array.isArray(body.contacts)) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    await saveContacts(body.contacts);
    return NextResponse.json({ ok: true, kv: isKvEnabled() });
  } catch (e) {
    console.error("POST error", e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
