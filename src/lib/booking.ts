import { pieces } from "./content";

export type Request = {
  name: string;
  contact: string; // phone / WhatsApp or e-mail
  eventDate: string; // YYYY-MM-DD
  items: string[]; // piece ids
  message: string;
};

export type RequestResult =
  | { ok: true; value: Request }
  | { ok: false; errors: Partial<Record<keyof Request, string>> };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9 ().-]{8,18}$/;
const ids = pieces.map((p) => p.id);

/** Total of the selected pieces (MAD). Unknown ids are ignored. */
export function estimate(items: string[]): number {
  return items.reduce(
    (sum, id) => sum + (pieces.find((p) => p.id === id)?.price ?? 0),
    0,
  );
}

export function mad(n: number): string {
  return `${new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(n)} MAD`;
}

/** Validates untrusted input. Used by the API route (server) and by the form (client). */
export function validateRequest(
  input: unknown,
  today = new Date(),
): RequestResult {
  const raw = (input ?? {}) as Record<string, unknown>;
  const errors: Partial<Record<keyof Request, string>> = {};

  const name = String(raw.name ?? "").trim();
  const contact = String(raw.contact ?? "").trim();
  const eventDate = String(raw.eventDate ?? "");
  const message = String(raw.message ?? "").trim();
  const items = Array.isArray(raw.items) ? raw.items.map(String) : [];

  if (name.length < 2 || name.length > 80)
    errors.name = "Indiquez votre nom (2 à 80 caractères).";
  if (!(EMAIL.test(contact) || PHONE.test(contact)) || contact.length > 120) {
    errors.contact = "Indiquez un numéro (WhatsApp) ou un e-mail valide.";
  }

  const startOfToday = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  const ms = Date.parse(`${eventDate}T00:00:00Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(eventDate) ||
    Number.isNaN(ms) ||
    ms < startOfToday
  ) {
    errors.eventDate = "Choisissez la date de votre événement (à venir).";
  }

  if (items.length < 1) errors.items = "Choisissez au moins une pièce.";
  else if (
    items.length > 6 ||
    items.some((id) => !ids.includes(id)) ||
    new Set(items).size !== items.length
  ) {
    errors.items = "Sélection invalide.";
  }
  if (message.length > 1000)
    errors.message = "Message trop long (1000 caractères maximum).";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, value: { name, contact, eventDate, items, message } };
}
