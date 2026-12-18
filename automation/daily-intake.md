# Daily events intake (instructions for the Claude scheduled task)

Keep the run short: read only the new adverts, do not explore the repo beyond
the files named here, and do not remove past events (a GitHub job does that).

You are updating the events list for the Birmingham School of Anaesthesia
website (https://www.thebsa.info). The list lives in `events/events.json` in
this repo. The webmaster approves every change by merging a pull request, so
you never commit to `main`.

## 1. Find new adverts

- In Gmail, search `label:"BSA Events" -label:"BSA Events/Processed"`.
  These are adverts sent to the BSA events inbox (forwarded emails, WhatsApp
  shares, NHSmail forwards). If there are none, stop: do nothing else.
- **Email scope (strict).** The Gmail account also holds the webmaster's
  personal mail. Run only the one search above. Never run any other Gmail
  search, never list or browse the inbox, and never open a message or thread
  that does not carry the `BSA Events` label. If a result was not sent to
  `events@thebsa.info` or `bsa.events.inbox@gmail.com`, skip it without
  reading further.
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

### Duplicates

The same event often arrives more than once (a WhatsApp share and a forwarded
email, a reminder, a flyer and a text version). Before adding an entry, compare
it with every entry in `events/events.json`, every open pull request, and the
other adverts in this run. Treat two as the same event when the start date
matches and the title, organiser or venue clearly refer to the same thing, even
if worded differently (e.g. "WRAP" and "West Midlands Regional Anaesthesia
Programme"; "QEHB" and "Queen Elizabeth Hospital Birmingham").

- Same event, nothing new: do not add it. List it under "Duplicates skipped"
  with the email subject and which entry it matches.
- Same event with new or corrected details (a booking link, a cost, a changed
  time, a flyer): update the existing entry instead of adding a new one, and
  list it under "Updated entries" with what changed.
- Same title but a different date: it is a separate date of a repeating
  course, so add it as its own entry.
- Unsure: add it and say so under "Please check".

Skip, and list under "Skipped" in the pull request with the reason:
- events that have already finished;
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
  with the original email's subject), then "Updated entries", "Duplicates
  skipped", "Please check" and "Skipped" sections (leave out empty ones). End by saying: merge to publish, or delete any entry you don't
  want before merging.
- Assign the pull request to `Stumpyf1Allan` and request their review.

## 4. Tidy up

- Add the Gmail label `BSA Events/Processed` to each message you handled
  (create the label if it does not exist). Do not delete, archive, reply to
  or forward any email.
- Finish with a two-line summary: how many adverts were read, how many
  entries were proposed, and the pull request link.
