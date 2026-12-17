# Putting the live events list on thebsa.info

The script `widget/bsa-events.js` reads `events/events.json` and draws the
list. It goes on the site once; after that, merging a pull request in this
repo updates the site within about 5 minutes.

## Step 1. Add the script to the site's head section (once)

1. In IONOS MyWebsite, open **Settings > Edit head section** (where the
   Christmas theme script lives).
2. Add this line at the end and save:

       <script src="https://cdn.jsdelivr.net/gh/birmingham-school-anaesthesia/bsa-website-data@main/widget/bsa-events.js" defer></script>

## Step 2. Mark where the list goes

1. Open the **Courses & Events** page in the editor.
2. Add a **Text** element where the list should appear (e.g. under the
   heading "Courses, Events and Fellowships").
3. Type exactly `[events]` as the only text in it. Save and publish.

On the live site the marker is replaced by the list. This works on phones,
unlike an HTML widget, which IONOS hides on mobile while "Only display
optimised content on smartphones and tablets" is ticked.

## Checking it

- Open https://www.thebsa.info/courses-events/ on a computer and a phone.
- With no events in `events.json` you see "No upcoming courses or events are
  listed at the moment" and the line inviting organisers to email
  events@thebsa.info.
- If you see the text `[events]` itself, the head script isn't loading: check
  step 1.

## Changing the script

jsDelivr caches `@main` for up to 12 hours. After changing `bsa-events.js`,
purge it by opening
https://purge.jsdelivr.net/gh/birmingham-school-anaesthesia/bsa-website-data@main/widget/bsa-events.js
(The events data is read straight from GitHub, so it is not affected.)

To preview locally, open `widget/preview.html` through a local web server,
e.g. `python3 -m http.server` in the repo folder.
