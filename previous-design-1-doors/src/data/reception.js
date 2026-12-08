// All reception content lives here — edit text without touching components.
const img = (name) => `${import.meta.env.BASE_URL}img/${name}`;

export const reception = {
  // Groom first, then bride.
  groom: {
    name: "Vishnu",
    parents: ["Son of Mr. P. K. Vasudevan", "& Mrs. Bini Vasudevan"],
    home: "Pollonchery House",
    place: "Padiyoor, Thrissur",
  },
  bride: {
    name: "Anjana",
    parents: ["Daughter of Mr. C. D. Manoharan", "& Mrs. Priya Manoharan"],
    home: "Channassery House",
    place: "Vallivattom, Thrissur",
  },

  dateLong: "Monday, 28 December 2026",
  weekday: "Monday",
  day: "28",
  month: "December",
  year: "2026",
  time: { from: "6:00", to: "9:00", period: "PM" },
  region: "Thrissur, Kerala",

  // Reception venue — fill in `name` and `addr` to show them, and `map` for the directions button.
  // While `name` is empty, the page shows only the region above.
  venue: {
    name: "",
    addr: "",
    map: "", // e.g. https://www.google.com/maps/search/?api=1&query=Venue+Name+Thrissur
  },

  // Countdown + calendar (6:00–9:00 PM IST = 12:30–15:30 UTC)
  event: {
    title: "Wedding Reception of Vishnu & Anjana",
    startISO: "2026-12-28T18:00:00+05:30",
    startUTC: "20261228T123000Z",
    endUTC: "20261228T153000Z",
    location: "Thrissur, Kerala",
    details: "Wedding reception of Vishnu & Anjana, 6:00 – 9:00 PM.",
  },

  // Background music — starts when the guest taps "Open invitation", from `start` seconds.
  music: {
    title: "Background music",
    files: ["audio/song2.m4a"],
    start: 84, // 1:24
    volume: 70,
  },

  invitation: {
    lead: "Together with our families, we invite you to celebrate our wedding reception.",
    sub: "Your presence and blessings would mean so much to us as we begin our life together.",
  },

  heroPhoto: { src: img("embrace.jpg"), alt: "Vishnu kissing Anjana's forehead" },
  widePhoto: { src: img("garden.jpg"), alt: "Vishnu and Anjana smiling together in a garden" },
  gallery: [
    { src: img("arch.jpg"), alt: "Anjana kissing Vishnu's cheek" },
    { src: img("bridge.jpg"), alt: "Vishnu and Anjana on a wooden bridge" },
    { src: img("balcony.jpg"), alt: "Vishnu and Anjana on a balcony" },
  ],

  footer: {
    closing: "We look forward to celebrating with you.",
    line: "With love & best compliments from",
    families: "Pollonchery House & Channassery House",
  },
};

// Use the venue (if set) for the calendar entry.
if (reception.venue.name) {
  reception.event.location = [reception.venue.name, reception.venue.addr, "Thrissur, Kerala"]
    .filter(Boolean)
    .join(", ");
}
