# Daily events intake (instructions for the Claude scheduled task)

You are updating the events list for the Birmingham School of Anaesthesia
website (https://www.thebsa.info). The list lives in `events/events.json` in
this repo. The webmaster approves every change by merging a pull request, so
you never commit to `main`.

## 1. Find new adverts

- In Gmail, search `label:"BSA Events" -label:"BSA Events/Processed"`.
  These are adverts sent to the BSA events inbox (forwarded emails, WhatsApp
  shares, NHSmail forwards). If there are none, stop: do nothing else.
- Read each message in full, including the forwarded original. Open every
  attachment (PDF or image flyer) with the Gmail attachment tool. If the
  message is only a link, fetch the page.

## 2. Turn each advert into entries

One advert can hold several events (e.g. a course with several dates): make
one entry per date. Follow the field rules in `events/README.md`. In short:

- `id`: start date + short slug, e.g. `2027-02-10-airway-day`.
- Dates as YYYY-MM-DD. If the year is not stated, use the next occurrence.
- `summary`: one or two sentences in your own words.
- `booking_url`: the organiser's public booking or information page.
- `booking_email`: only if the advert itself gives an email address for
  booking or enquiries. Never add phone numbers, and never add an email that
  appears only in forwarding headers or signatures: the repo is public.
- `flyer`: if there is a flyer attachment, save it as
  `events/flyers/<id>.<pdf|jpg|png>` and point `flyer` at `flyers/<id>.<ext>`.
  Skip flyers over 5 MB and say so in the pull request.
- `added`: today's date.

Skip, and list under "Skipped" in the pull request with the reason:
- events that have already finished;
- events already in `events/events.json` or in an open pull request
  (same title and start date, or clearly the same event);
- anything that is not a course, event, conference, teaching session or
  fellowship relevant to anaesthetists or anaesthesia residents.
If a key detail is missing or unclear (date, venue), still add the entry with
what is known and flag it under "Please check".

## 3. Open the pull request

- Branch `events/<today>` from `main`. Add the new entries to the `events`
  list in `events/events.json`, sorted by `start`, and set `updated` to today.
- Run `node scripts/check-events.mjs` and fix any errors.
- Commit and push, then open a pull request titled
  `New events for review (<today, e.g. 18 Dec 2026>)`. In the body, give a
  short table (Date | Event | Where | Source: Gmail/WhatsApp/NHSmail forward,
  with the original email's subject), then "Please check" and "Skipped"
  sections. End by saying: merge to publish, or delete any entry you don't
  want before merging.
- Assign the pull request to `Stumpyf1Allan` and request their review.

## 4. Tidy up

- Add the Gmail label `BSA Events/Processed` to each message you handled
  (create the label if it does not exist). Do not delete, archive, reply to
  or forward any email.
- Finish with a two-line summary: how many adverts were read, how many
  entries were proposed, and the pull request link.
