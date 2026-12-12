import { ArrowUpRight, BedDouble, CalendarCheck, Inbox, ListChecks, ReceiptText, Smartphone } from "lucide-react";
import { Reveal, SectionTitle } from "./Reveal";
import { EVENTFLOW } from "@/lib/eventflow";

// What the venue runs on EventFlow, told from the family's side. Links to the EventFlow website.
const SERVICES = [
  { icon: Inbox, t: "Enquiries answered fast", d: "Your enquiry from this website reaches our team's phones the moment you send it." },
  { icon: CalendarCheck, t: "Your date, held safely", d: "One live calendar for the hall, lawn and rooms. No double bookings, no lost diary pages." },
  { icon: Smartphone, t: "Your celebration, live", d: "You get your own booking code. Open the EventFlow app to see the schedule and every preparation as it is done, with photos." },
  { icon: ListChecks, t: "Every task, owned", d: "Décor, catering, lights, cleaning: each job is given to a person and checked off, so nothing is forgotten." },
  { icon: ReceiptText, t: "Bills you can trust", d: "Booking confirmation, invoice and every payment receipt arrive on WhatsApp as clean PDFs." },
  { icon: BedDouble, t: "Rooms for your family", d: "Guest rooms planned with the events, so elders know where to rest between functions." },
] as const;

export function EventFlowServices() {
  return (
    <section className="relative overflow-hidden bg-ivory py-28" aria-labelledby="eventflow-title">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-40 h-[26rem] w-[26rem] rounded-full bg-forest/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-10 md:grid-cols-[1.2fr_1fr]">
          <SectionTitle eyebrow="Managed with EventFlow" line1="Your celebration," line2="in your pocket" />
          <Reveal delay={0.1}>
            <p id="eventflow-title" className="max-w-md leading-relaxed text-muted-foreground">
              Behind the scenes, Vrindavan Vatika runs bookings, the team and guest updates on{" "}
              <a href={EVENTFLOW.website} target="_blank" rel="noreferrer" className="font-semibold text-forest underline decoration-gold underline-offset-4">
                EventFlow
              </a>
              , so your family always knows what is ready and what is next.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-border/70 bg-card/70 p-7 shadow-soft backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-gold/60">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-charcoal">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-forest">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <a href={EVENTFLOW.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-gold hover:text-charcoal">
              See how EventFlow works <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={EVENTFLOW.playStore} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-forest px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-ivory">
              Get the family app
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
