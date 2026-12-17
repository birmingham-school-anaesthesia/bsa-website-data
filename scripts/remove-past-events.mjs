// Deletes events that have finished, and their flyers. Run: node scripts/remove-past-events.mjs
// An event is kept until the day after its end date (or start date if there is no end),
// matching what the website shows. Dates are compared in UK time.
import { readFileSync, writeFileSync, existsSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const file = "events/events.json";
const data = JSON.parse(readFileSync(file, "utf8"));
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());

const keep = [], gone = [];
for (const e of data.events) ((e.end || e.start) < today ? gone : keep).push(e);
if (!gone.length) { console.log("No past events."); process.exit(0); }

const stillUsed = new Set(keep.map((e) => e.flyer).filter(Boolean));
for (const e of gone) {
  if (e.flyer && !/^https?:/.test(e.flyer) && !stillUsed.has(e.flyer)) {
    const p = join("events", e.flyer);
    if (existsSync(p)) unlinkSync(p);
  }
  console.log(`Removed ${e.id}`);
}
data.events = keep;
data.updated = today;
writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
