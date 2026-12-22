# Events feed

`events.json` is the list shown in the "Upcoming courses and events" box on
https://www.thebsa.info/courses-events/. Past events hide themselves: an event
stays on the site until the day after its `end` date (or `start` date if there
is no `end`). A GitHub job ("Remove past events") then deletes it, and its
flyer, from this file every night at about 3am, so you never need to.

Flyers (PDF or image) go in `flyers/`. Keep file names lowercase with hyphens,
e.g. `flyers/2027-02-10-airway-day.pdf`.

## How events get here

1. Adverts are forwarded to the BSA events inbox (email, WhatsApp "share to
   email", NHSmail forwarding rule).
2. A daily Claude task reads new adverts, writes one entry per event, saves any
   flyer, and opens a pull request titled "New events for review".
3. The webmaster reads the pull request and merges it to publish, or closes it
   (or deletes single entries) to reject. Nothing reaches the site without that
   merge.

## Fields

| Field | Required | Example | Notes |
|---|---|---|---|
| `id` | yes | `2027-02-10-airway-day` | start date + short slug, unique |
| `title` | yes | `Difficult Airway Skills Day` | as the organiser names it |
| `start` | yes | `2027-02-10` | YYYY-MM-DD |
| `end` | no | `2027-02-11` | only for multi-day events |
| `time` | no | `08:30-17:00` | |
| `venue` | yes | `QEHB Education Centre` or `Online (Zoom)` | |
| `organiser` | no | `Walsall Anaesthetic Department` | an organisation, not a personal email |
| `audience` | no | `Stage 1 residents` | |
| `cost` | no | `£120`, `Free` | |
| `summary` | no | one or two plain sentences | no copied blocks of text |
| `booking_url` | no | `https://...` | public booking or info page |
| `booking_email` | no | `courses@example.nhs.uk` or a list | only an address the advert itself gives for booking or enquiries |
| `more_links` | no | `[{"text": "Register to teach", "url": "https://..."}]` | extra links shown after the booking link |
| `closing_date` | no | `2027-01-31` | booking deadline, shown if in the future |
| `flyer` | no | `flyers/2027-02-10-airway-day.pdf` | path in this folder, or a full URL |
| `flyer_image` | no | `flyers/2027-02-10-airway-day-poster.jpg` | picture of the poster, made by `scripts/make-poster.sh`. For the new website only: the current site ignores it |
| `added` | yes | `2026-12-17` | date the entry was made |

This repo is public. Phone numbers and private details never go in an entry.
An email address goes only in `booking_email`, and only when the advert itself
publishes it as the way to book or enquire.

`sample-events.json` holds made-up entries for testing the widget only.
