# bsa-website-data

Data for the Birmingham School of Anaesthesia website, https://www.thebsa.info

Widgets on the website (IONOS "Widget / HTML" elements) load their content from files in this repo, so sections like courses, events and key dates can be updated without opening the IONOS editor.

- Owner: Birmingham School of Anaesthesia webmaster
- Keep this repo free of personal data: it is public.

## Contents

- `events/` – the live events list (`events.json`), flyers, and the field guide.
- `widget/` – the script that shows the events list on the site, a preview page, and IONOS setup steps.
- `automation/daily-intake.md` – instructions the daily Claude task follows to turn forwarded adverts into a pull request for approval.
- `scripts/check-events.mjs` – checks `events.json` (run automatically on every pull request).
