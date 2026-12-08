# Vishnu & Anjana — Evening Reception Invitation ("Palace at night")

A mobile-first digital invitation for the evening reception on **Monday, 28 December 2026, 6:00 – 9:00 PM**.
This is a separate design from `../RECEPTION-VISHNU-ANJANA`. It is set inside a palace at night: ink and velvet blacks, antique gold line work and ivory type. Fonts: Cormorant Garamond and Jost.

The page runs in this order:

1. **Palace doors.** Guests tap **Open invitation**. The doors swing open and the music starts.
2. **The hall.** A gold chandelier lights up above the couple's names and their photo, which sits in a palace arch.
3. **The invitation.**
4. **The families.** Vishnu first, then Anjana.
5. **The night window.** The date, time, venue, calendar buttons and countdown sit inside a tall arched window that looks out on a crescent moon and stars, which shows that this is an evening event.
6. **Photos.** Three arched frames that open in a photo viewer.
7. **Closing note.**

```
index.html                    Vite entry (meta tags, fonts)
public/img/*.jpg              photos
public/audio/song2.m4a        background music (starts at 1:24)
src/data/reception.js         ALL text, date, time, venue, photos  ← edit here
src/components/               Intro (doors), Hero, Invitation, Couple, Evening (night window), Gallery, Footer, Music, Ornaments
src/styles.css                palette & fonts at the top in :root
```

## Venue

The venue is not set yet. Fill it in `src/data/reception.js`:

```js
venue: {
  name: "Venue name",
  addr: "Area / landmark",
  map: "https://www.google.com/maps/search/?api=1&query=Venue+Name+Thrissur",
},
```

While `name` is empty, the page shows only "Thrissur, Kerala". Setting `map` adds a **Get directions** button.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the built dist/
```

## Hosting

Run `npm run build` and deploy `dist/` to any static host (Netlify drag-and-drop, Vercel, Cloudflare Pages, GitHub Pages).
After hosting, update `og:image` and `og:url` in `index.html` to absolute URLs so WhatsApp shows a photo preview.

The link `https://YOUR-DOMAIN/#evening` skips the doors and goes straight to the date, time and venue.
