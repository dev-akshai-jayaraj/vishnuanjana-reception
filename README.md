# Vishnu & Anjana — Evening Reception Invitation ("Palace ballroom at night")

A mobile-first digital invitation for the evening reception on **Monday, 28 December 2026, 6:00 – 9:00 PM**.

The design is set in a palace ballroom at night: royal navy, champagne gold, a crystal-curtain chandelier and soft out-of-focus ballroom lights. It deliberately shares nothing with the wedding invitation (`../RSVP-ANJANA`): there are no doors, no arches, no lamps and no Cormorant type. The structure follows the client's reference (neethu-weds-ashish), which uses a welcome card, a full-photo hero, a sticky navigation bar, cards with a slow gold glare, a photo grid and countdown tiles.
Fonts: Great Vibes (script), Playfair Display, Montserrat.

The page runs in this order:

1. **Welcome screen.** A frosted card sits over the dimmed couple photo. Guests tap **View Invitation**, the card dissolves and the music starts.
2. **Hero.** A full-screen photo, tinted towards night-time navy, with the names in gold script.
3. **Navigation bar.** Couple · Events · Moments · Countdown. It highlights the section in view.
4. **Invitation text.** Ends with the Thalikettu venue (Guruvayur Sree Krishna Temple).
5. **The Couple.** Glass cards with gold monogram medallions (Vishnu first, then Anjana).
6. **The Celebrations.** A Wedding Celebration card (morning, 10:30 AM, same venue), then the reception card, which shows a moon and stars, the date, time and venue, and calendar buttons.
7. **Our Moments.** A photo grid. Tap any photo to open the full-screen viewer.
8. **Countdown.** Four glass tiles.
9. **Footer.** Families, hashtag and month.

```
index.html                    Vite entry (meta tags, fonts)
public/img/*.jpg              photos
public/audio/tere-naal.m4a    background music ("Tere Naal" from 2:39 to the end, loops)
public/audio/client-song.m4a  earlier track (client's video, first 22 s; unused)
public/audio/song2.m4a        earlier track (unused; started at 1:24)
src/data/reception.js         ALL text, date, time, venue, photos, hashtag  ← edit here
src/components/               Welcome, Nav, Hero, Invitation, Couple, Evening, Gallery, Countdown, Footer, Music, Lights, Icons
src/styles.css                palette & fonts at the top in :root
previous-design-1-doors/      the first palace version (black & gold doors) — safe to delete
```

## Opening photo

`opening` in `src/data/reception.js` picks the welcome/hero photo: `together` (the client's choice), `classic`, `bridge` or `curtains`.
The other options are kept but hidden. To preview them again, set `openingPreview: true` and add `?opening=<key>` to the link, e.g. `http://localhost:5173/?opening=curtains`.

## Venue

The venue is not set yet. Fill it in `src/data/reception.js`:

```js
venue: {
  name: "Venue name",
  addr: "Area / landmark",
  map: "https://www.google.com/maps/search/?api=1&query=Venue+Name+Thrissur",
},
```

While `name` is empty, the card shows only "Thrissur, Kerala". Setting `map` adds a **View Map Location** button.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npx vite --host    # also reachable from a phone on the same Wi-Fi
npm run build      # production build → dist/
```

## Hosting

Run `npm run build` and deploy `dist/` to any static host (Netlify drag-and-drop, Vercel, Cloudflare Pages, GitHub Pages).
After hosting, update `og:image` and `og:url` in `index.html` to absolute URLs so WhatsApp shows a photo preview.

The link `https://YOUR-DOMAIN/#evening` skips the welcome screen and goes straight to the event details.
