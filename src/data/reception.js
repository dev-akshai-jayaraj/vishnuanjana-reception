// All reception content lives here — edit text without touching components.
const img = (name) => `${import.meta.env.BASE_URL}img/${name}`;

export const reception = {
  // Groom first, then bride.
  groom: {
    name: "Vishnu",
    parents: ["Son of Mr. P. K. Vasudevan", "& Mrs. Bini Vasudevan"],
    home: "Pollamchery House",
    place: "Padiyoor, Thrissur",
  },
  bride: {
    name: "Anjana",
    parents: ["Daughter of Mr. C. D. Manoharan", "& Mrs. Priya Manoharan"],
    home: "Chanassery House",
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
    name: "MD Convention Centre",
    addr: "Konathukunnu",
    // Replace with the venue's own Google Maps share link if the family sends one.
    map: "https://www.google.com/maps/search/?api=1&query=MD+Convention+Centre+Konathukunnu",
  },

  // Morning function — its own card above the evening reception, at the reception venue.
  // (Client, 13 Dec 2026: the morning function is the wedding celebration, 10:30, MD Convention Centre Konathukunnu.)
  morning: {
    title: "Wedding Celebration",
    time: "10:30 AM",
    // Same day and venue as the reception (date, venue and map come from above).
  },

  // The wedding ceremony (morning) — mentioned under the invitation text, venue only.
  ceremony: {
    title: "Thalikettu",
    place: "Guruvayur Sree Krishna Temple",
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
  // tere-naal.m4a: "Tere Naal" from 2:39 to the end (~42 s), cut from
  // client_suggestions/Tere-Naal-Video-SnapYT.App.mp3 with a short fade in/out; loops.
  // Earlier tracks: audio/client-song.m4a (client's video, 22 s), audio/song2.m4a (from 1:24).
  music: {
    title: "Tere Naal",
    files: ["audio/tere-naal.m4a"],
    start: 0,
    volume: 70,
  },

  invitation: {
    lead: "Together with our families, we invite you to celebrate our wedding reception.",
    sub: "Your presence and blessings would mean so much to us as we begin our life together.",
  },

  // Opening photo (welcome screen + hero). Pick one of `openingPhotos` below.
  // The client chose "together" (7 Dec 2026); the others are kept, just not shown.
  opening: "together",
  // Set to true to preview the others again with ?opening=<key> in the link,
  // e.g. https://YOUR-DOMAIN/?opening=curtains
  openingPreview: false,

  // phone: photo for portrait screens · wide: photo for landscape screens (defaults to phone)
  // pos: which part of the photo stays in view (CSS object-position); widePos: same, wide screens
  // band: landscape photo — on phones show it whole across the top instead of cropping it
  // tint: shift the top of the photo towards night-time navy (off for close, bright faces)
  openingPhotos: {
    classic: {
      phone: img("embrace.jpg"),
      wide: img("garden.jpg"),
      pos: "50% 35%",
      alt: "Vishnu kissing Anjana's forehead",
    },
    bridge: {
      phone: img("bridge.jpg"),
      pos: "45% 38%",
      widePos: "50% 28%",
      alt: "Vishnu and Anjana on a wooden bridge",
    },
    together: {
      phone: img("together.jpg"),
      pos: "37% 40%",
      tint: false,
      alt: "Vishnu holding Anjana close",
    },
    curtains: {
      phone: img("curtains.jpg"),
      pos: "36% 50%",
      widePos: "50% 50%",
      band: true,
      tint: false,
      alt: "Anjana and Vishnu smiling at each other by a window",
    },
  },
  // "Moments" grid — the first photo is shown larger.
  gallery: [
    { src: img("garden.jpg"), alt: "Vishnu and Anjana smiling together in a garden", wide: true },
    { src: img("arch.jpg"), alt: "Anjana kissing Vishnu's cheek" },
    { src: img("bridge.jpg"), alt: "Vishnu and Anjana on a wooden bridge" },
    { src: img("balcony.jpg"), alt: "Vishnu and Anjana on a balcony" },
    { src: img("embrace.jpg"), alt: "Vishnu kissing Anjana's forehead" },
  ],

  hashtag: "#VishnuWedsAnjana",

  footer: {
    closing: "We look forward to celebrating with you.",
    line: "With love & best compliments from",
    families: "Pollamchery House & Chanassery House",
  },
};

// The opening photo in use: with openingPreview on, ?opening=<key> in the link wins over `opening`.
const asked = reception.openingPreview
  ? new URLSearchParams(window.location.search).get("opening")
  : null;
const key = reception.openingPhotos[asked] ? asked : reception.opening;
const pick = reception.openingPhotos[key] || reception.openingPhotos.classic;
reception.openingPhoto = { key, tint: true, ...pick, wide: pick.wide || pick.phone };

// Use the venue (if set) for the calendar entry.
if (reception.venue.name) {
  reception.event.location = [reception.venue.name, reception.venue.addr, "Thrissur, Kerala"]
    .filter(Boolean)
    .join(", ");
}
