// Checks events/events.json before it goes live. Run: node scripts/check-events.mjs [file]
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

const file = process.argv[2] || "events/events.json";
const errors = [];
let data;
try {
  data = JSON.parse(readFileSync(file, "utf8"));
} catch (e) {
  console.error(`${file}: not valid JSON (${e.message})`);
  process.exit(1);
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const validDate = (s) => DATE.test(s) && !isNaN(new Date(s + "T00:00:00Z"));
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE = /(\+44\s?7\d{3}|\b07\d{3})\s?\d{3}\s?\d{3}\b/;
const ALLOWED_EMAILS = ["events@thebsa.info", "webmaster@thebsa.info"];

if (!Array.isArray(data.events)) errors.push("top level must have an \"events\" list");
const ids = new Set();
(data.events || []).forEach((e, i) => {
  const at = `event ${i + 1} (${e.id || e.title || "no id"})`;
  for (const k of ["id", "title", "start", "venue", "added"]) if (!e[k]) errors.push(`${at}: missing ${k}`);
  if (e.id && ids.has(e.id)) errors.push(`${at}: duplicate id`);
  ids.add(e.id);
  for (const k of ["start", "end", "closing_date", "added"]) {
    if (e[k] && !validDate(e[k])) errors.push(`${at}: ${k} must be YYYY-MM-DD`);
  }
  if (e.end && e.start && e.end < e.start) errors.push(`${at}: end is before start`);
  for (const k of ["booking_url"]) {
    if (e[k] && !/^https?:\/\//.test(e[k])) errors.push(`${at}: ${k} must start with https://`);
  }
  for (const m of [].concat(e.booking_email || [])) {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) errors.push(`${at}: booking_email "${m}" is not an email address`);
  }
  for (const l of e.more_links || []) {
    if (!l.text || !/^https?:\/\//.test(l.url || "")) errors.push(`${at}: more_links entries need text and an https:// url`);
  }
  if (e.flyer && !/^https?:\/\//.test(e.flyer) && !existsSync(join(dirname(file), e.flyer))) {
    errors.push(`${at}: flyer file ${e.flyer} not found`);
  }
  if (e.flyer_image) {
    if (!/\.(jpe?g|png|webp)$/i.test(e.flyer_image)) errors.push(`${at}: flyer_image must be a picture (jpg, png or webp)`);
    if (!/^https?:\/\//.test(e.flyer_image) && !existsSync(join(dirname(file), e.flyer_image))) {
      errors.push(`${at}: flyer_image file ${e.flyer_image} not found`);
    }
  }
  for (const [k, v] of Object.entries(e)) {
    if (typeof v !== "string" || k === "booking_url" || k === "flyer" || k === "flyer_image" || k === "booking_email") continue;
    const m = v.match(EMAIL);
    if (m && !ALLOWED_EMAILS.includes(m[0].toLowerCase())) errors.push(`${at}: ${k} contains an email address (public repo)`);
    if (PHONE.test(v)) errors.push(`${at}: ${k} contains a mobile number (public repo)`);
  }
});

if (errors.length) {
  console.error(errors.map((e) => "- " + e).join("\n"));
  process.exit(1);
}
console.log(`${file}: ${data.events.length} events OK`);
