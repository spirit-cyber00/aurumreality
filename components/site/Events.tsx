import { getUpcomingEvents } from "@/lib/data";
import { ArrowRight } from "./icons";

const fmt = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** Upcoming events only. Events disappear automatically the day after they end. */
export async function Events() {
  const events = await getUpcomingEvents();
  if (events.length === 0) return null;
  return (
    <section aria-label="Upcoming events" className="border-b border-hairline bg-parchment-glow">
      <div className="container-x divide-y divide-hairline">
        {events.map((e) => (
          <div key={e.id} className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Upcoming · {e.location}</p>
              <p className="mt-2 text-lg font-medium">{e.title}</p>
              <p className="mt-1 text-sm text-muted">
                {fmt(e.starts_on)}{e.ends_on !== e.starts_on ? ` to ${fmt(e.ends_on)}` : ""}. {e.body}
              </p>
            </div>
            <a href={e.link_url || "/contact#enquire"} className="btn btn-outline shrink-0">
              Arrange a meeting <ArrowRight />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
