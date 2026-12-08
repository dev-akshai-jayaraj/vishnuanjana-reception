export function googleCalendarUrl(e) {
  const u = new URL("https://calendar.google.com/calendar/render");
  u.searchParams.set("action", "TEMPLATE");
  u.searchParams.set("text", e.title);
  u.searchParams.set("dates", `${e.startUTC}/${e.endUTC}`);
  u.searchParams.set("location", e.location);
  u.searchParams.set("details", e.details);
  return u.toString();
}

export function downloadIcs(e) {
  const esc = (s) => s.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Vishnu & Anjana//Reception//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:vishnu-anjana-reception-20261228@wedding",
    `DTSTAMP:${stamp}`,
    `DTSTART:${e.startUTC}`,
    `DTEND:${e.endUTC}`,
    `SUMMARY:${esc(e.title)}`,
    `LOCATION:${esc(e.location)}`,
    `DESCRIPTION:${esc(e.details)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT3H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(e.title)} this evening`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "Vishnu-Anjana-Reception.ics" });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
