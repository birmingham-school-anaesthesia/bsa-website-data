/*!
 * BSA upcoming events list
 * https://github.com/birmingham-school-anaesthesia/bsa-website-data
 *
 * Shows the events in events/events.json on thebsa.info. Past events hide
 * themselves. The list appears in either:
 *   - an element with id="bsa-events" (IONOS HTML widget), or
 *   - a text paragraph that contains only [events] (works on phones too,
 *     because IONOS hides HTML widgets on mobile).
 *
 * Note for IONOS head-section use: this file builds the page with DOM calls
 * and never writes a closing-tag sequence inside a string, because IONOS
 * rewrites those in head scripts.
 */
(function () {
  "use strict";

  var REPO = "birmingham-school-anaesthesia/bsa-website-data";
  var DATA_URL = "https://raw.githubusercontent.com/" + REPO + "/main/events/events.json";
  var FILE_BASE = "https://cdn.jsdelivr.net/gh/" + REPO + "@main/events/";
  var SUBMIT_EMAIL = "events@thebsa.info";
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  function today() {
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function fmt(d, withDay) {
    return (withDay ? DAYS[d.getDay()] + " " : "") + d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }

  function fmtRange(start, end) {
    if (!end || end.getTime() === start.getTime()) return fmt(start, true);
    if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
      return start.getDate() + "\u2013" + fmt(end, false);
    }
    return fmt(start, false) + " \u2013 " + fmt(end, false);
  }

  function fileUrl(p) {
    if (!p) return "";
    if (/^https?:\/\//i.test(p)) return p;
    return FILE_BASE + p.replace(/^\/+/, "");
  }

  function safeHref(u) {
    return /^https?:\/\//i.test(u || "") ? u : "";
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.appendChild(document.createTextNode(text));
    return e;
  }

  function link(href, text, label) {
    var a = el("a", "bsa-ev-link", text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    if (label) a.setAttribute("aria-label", label);
    return a;
  }

  function addStyles() {
    if (document.getElementById("bsa-ev-style")) return;
    var css =
      ".bsa-ev{margin:0 0 1.5em}" +
      ".bsa-ev-list{list-style:none;margin:0;padding:0}" +
      ".bsa-ev-item{border-left:4px solid #1d4f91;background:#f5f7fa;padding:.8em 1em;margin:0 0 .8em}" +
      ".bsa-ev-date{font-weight:700;display:block;margin-bottom:.2em}" +
      ".bsa-ev-title{font-size:1.1em;font-weight:700;margin:0 0 .3em}" +
      ".bsa-ev-meta{margin:.1em 0;font-size:.95em}" +
      ".bsa-ev-summary{margin:.4em 0}" +
      ".bsa-ev-actions{margin-top:.4em}" +
      ".bsa-ev-link{margin-right:1.2em;font-weight:600;display:inline-block}" +
      ".bsa-ev-note{font-size:.9em;color:#555}";
    var s = document.createElement("style");
    s.id = "bsa-ev-style";
    s.appendChild(document.createTextNode(css));
    document.head.appendChild(s);
  }

  function upcoming(events) {
    var t = today();
    return (events || [])
      .map(function (e) {
        var start = parseDate(e.start);
        var end = parseDate(e.end) || start;
        return start ? { e: e, start: start, end: end } : null;
      })
      .filter(function (x) { return x && x.end >= t && x.e.title; })
      .sort(function (a, b) { return a.start - b.start || a.e.title.localeCompare(b.e.title); });
  }

  function meta(label, value) {
    var p = el("p", "bsa-ev-meta");
    p.appendChild(el("strong", null, label + ": "));
    p.appendChild(document.createTextNode(value));
    return p;
  }

  function renderItem(x) {
    var e = x.e;
    var li = el("li", "bsa-ev-item");
    var date = el("span", "bsa-ev-date", fmtRange(x.start, x.end) + (e.time ? ", " + e.time : ""));
    li.appendChild(date);
    li.appendChild(el("h3", "bsa-ev-title", e.title));
    if (e.venue) li.appendChild(meta("Where", e.venue));
    if (e.organiser) li.appendChild(meta("Run by", e.organiser));
    if (e.audience) li.appendChild(meta("For", e.audience));
    if (e.cost) li.appendChild(meta("Cost", e.cost));
    var close = parseDate(e.closing_date);
    if (close && close >= today()) li.appendChild(meta("Book by", fmt(close, false)));
    if (e.summary) li.appendChild(el("p", "bsa-ev-summary", e.summary));

    var actions = el("p", "bsa-ev-actions");
    var book = safeHref(e.booking_url);
    if (book) actions.appendChild(link(book, "Book or find out more", "Book or find out more: " + e.title));
    [].concat(e.booking_email || []).forEach(function (m) {
      if (/^[^@\s]+@[^@\s]+$/.test(m)) {
        var a = el("a", "bsa-ev-link", "Email " + m);
        a.href = "mailto:" + m;
        actions.appendChild(a);
      }
    });
    (e.more_links || []).forEach(function (l) {
      var u = safeHref(l && l.url);
      if (u && l.text) actions.appendChild(link(u, l.text, l.text + ": " + e.title));
    });
    var flyer = safeHref(fileUrl(e.flyer));
    if (flyer) actions.appendChild(link(flyer, "View flyer", "View flyer: " + e.title));
    if (actions.childNodes.length) li.appendChild(actions);
    return li;
  }

  function footer() {
    var p = el("p", "bsa-ev-note", "Running a course or event for anaesthetists in the West Midlands? Email the details or flyer to ");
    var a = el("a", null, SUBMIT_EMAIL);
    a.href = "mailto:" + SUBMIT_EMAIL;
    p.appendChild(a);
    p.appendChild(document.createTextNode("."));
    return p;
  }

  function render(target, data) {
    var box = el("div", "bsa-ev");
    var items = upcoming(data && data.events);
    if (!items.length) {
      box.appendChild(el("p", null, "No upcoming courses or events are listed at the moment."));
    } else {
      var ul = el("ul", "bsa-ev-list");
      items.forEach(function (x) { ul.appendChild(renderItem(x)); });
      box.appendChild(ul);
    }
    box.appendChild(footer());
    target.innerHTML = "";
    target.appendChild(box);
  }

  function renderError(target) {
    target.innerHTML = "";
    var box = el("div", "bsa-ev");
    box.appendChild(el("p", null, "The events list could not be loaded. Please try again later."));
    box.appendChild(footer());
    target.appendChild(box);
  }

  function findTargets() {
    var found = [];
    var byId = document.getElementById("bsa-events");
    if (byId) found.push(byId);
    var ps = document.querySelectorAll("p, div");
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      // Use the innermost match only, so an IONOS module wrapper is never replaced.
      if (p.querySelector("p, div")) continue;
      if ((p.textContent || "").replace(/\s+/g, "") === "[events]") {
        var holder = document.createElement("div");
        holder.className = "bsa-events-holder";
        p.parentNode.replaceChild(holder, p);
        found.push(holder);
      }
    }
    return found;
  }

  function inEditor() {
    // Never touch the page inside the IONOS editor, or the list could be saved into the page.
    if (/mywebsite-editor|website-builder|sitebuilder|ionos\./i.test(location.hostname)) return true;
    if (document.querySelector("[contenteditable='true'], .cke_editable")) return true;
    try { if (window.self !== window.top && !/thebsa\.info$/i.test(location.hostname)) return true; } catch (e) { return true; }
    return false;
  }

  function run() {
    if (inEditor()) return;
    var targets = findTargets();
    if (!targets.length) return;
    addStyles();
    var url = (targets[0].getAttribute && targets[0].getAttribute("data-src")) || window.BSA_EVENTS_URL || DATA_URL;
    targets.forEach(function (t) { t.setAttribute("aria-busy", "true"); });
    fetch(url, { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) { targets.forEach(function (t) { render(t, data); t.removeAttribute("aria-busy"); }); })
      .catch(function () { targets.forEach(function (t) { renderError(t); t.removeAttribute("aria-busy"); }); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
