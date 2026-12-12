// EventFlow connection. Vrindavan Vatika runs its bookings, team and guest updates on EventFlow
// (https://eventflow.mohammadramiz.in). Enquiries from this website land straight in the venue's
// EventFlow app (Enquiries inbox), so the team can call back and turn them into bookings.
//
// One codebase can serve more venues: each venue on EventFlow has its own slug. Set it per site with
//   VITE_EVENTFLOW_VENUE=<slug>            (default: vrindavan-vatika)
//   VITE_EVENTFLOW_API=<api base>/api/v1   (default: the live EventFlow API)
// The API must list this website in CORS_ORIGINS.
import type { Enquiry } from "./enquiry";

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

export const EVENTFLOW = {
  name: "EventFlow",
  website: "https://eventflow.mohammadramiz.in",
  api: (env.VITE_EVENTFLOW_API || "https://api.eventflow.loopax.online/api/v1").replace(/\/+$/, ""),
  venue: env.VITE_EVENTFLOW_VENUE || "vrindavan-vatika",
  playStore: "https://play.google.com/store/apps/details?id=in.loopax.ramiz.eventflow",
} as const;

export type SendResult = { ok: true; message: string } | { ok: false; message: string };

/** Sends one enquiry to the venue's EventFlow inbox. [honeypot] is the hidden 'website' field. */
export async function sendEnquiry(f: Enquiry, opts: { honeypot?: string; venue?: string } = {}): Promise<SendResult> {
  const venue = opts.venue || EVENTFLOW.venue;
  const body = {
    name: f.name.trim(),
    phone: f.phone.trim(),
    email: f.email.trim() || null,
    occasion: f.eventType || null,
    event_date: f.date || null,
    guests: f.guests ? Number(f.guests) : null,
    space_pref: f.venue || null,
    message: f.message.trim() || null,
    website: opts.honeypot || null,
  };
  try {
    const r = await fetch(`${EVENTFLOW.api}/public/venues/${encodeURIComponent(venue)}/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await r.json().catch(() => ({}))) as { message?: string; error?: { message?: string } };
    if (r.ok) return { ok: true, message: data.message || "Thank you! We will call you soon." };
    if (r.status === 422) return { ok: false, message: "Some details look wrong. Please check your phone number and date." };
    return { ok: false, message: data.error?.message || "Your enquiry did not go through. Please try again or WhatsApp us." };
  } catch {
    return { ok: false, message: "We could not reach our system. Check your internet, or WhatsApp us." };
  }
}
