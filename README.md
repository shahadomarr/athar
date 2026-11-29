# Athar (أثر) — Interactive Cultural Tourism Marketplace MVP

> **Authentic Saudi culture, experienced in just a few hours.**

This website is a **university MVP prototype** for the KFUPM BUS200 entrepreneurship project.
Athar is a *hypothetical* two-sided marketplace that connects travelers with local hosts offering
2–4-hour Saudi cultural experiences: handicrafts, Saudi cooking & coffee, and heritage walks.

**This is not a real business.** All listings, hosts and prices are fictional. No real bookings,
payments or personal data are collected. Everything runs in the visitor's browser.

---

## 1. What Athar is

- **Travelers** discover short, authentic cultural experiences, compare them and book them online.
- **Hosts** (artisans, home chefs, cultural instructors, qualified heritage guides) list their experiences.
- **Business model (proposed):** a 15% commission charged to hosts on completed bookings.
  Customer prices do **not** include an extra 15% fee.

## 2. Website features

| Area | What works |
|---|---|
| Home | Hero, "Book an Experience" call-to-action, 3 categories, "Why Athar", featured experiences, 6-step journey, recently viewed |
| Explore | 9 demo experiences, live search, filters (city, category, price, duration), sorting, "Saved only" toggle |
| Experience details | Image, location, duration, group size, language, price, description, what you'll learn, what's included, host profile, demo dates |
| Booking | Experience → Date & time → Participants → Review → Confirm → Success screen with a random booking reference (e.g. `ATH-7KQ2MX`) |
| My Bookings | Bookings saved in the browser (localStorage), view or remove them |
| How It Works | Interactive 4-step stepper with a phone mock-up |
| Become a Host | Host benefits, 15% commission calculator, pre-filled host form (nothing is sent anywhere) |
| About | Problem, mission, vision, differentiation, hypothetical planning figures |
| Extras | Full English / Arabic (RTL) toggle, favorites, toasts, mobile bottom navigation, animations that respect "reduce motion" |

A single "About this project" note at the bottom of the home page explains that Athar is a
BUS200 concept, that listings are illustrative, and that no real bookings or payments are made.

## 3. Project structure

```
athar/
├── index.html          Page shell (header, footer, navigation)
├── style.css           All styles (mobile-first, design tokens at the top)
├── script.js           App logic: router, views, filters, booking flow, translations
├── data.js             Experience data (edit this to change listings)
├── README.md
└── assets/
    ├── logo-full.png       Full Athar logo
    ├── logo-mark.png       Logo emblem (header & footer)
    ├── favicon.png
    ├── apple-touch-icon.png
    └── images/             Original illustrations (one SVG per experience)
```

There is **no build step**, no server code and no API keys.

## 4. How to test locally

**Option A — double-click:** open `index.html` in Chrome, Safari or Edge. Everything works from the file.

**Option B — local server (closer to GitHub Pages):**

```bash
cd athar
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser. To test on your phone, connect it to the same
Wi-Fi and open `http://YOUR-COMPUTER-IP:8000`.

To see the phone layout on a computer: open Chrome DevTools (`Cmd+Option+I` / `F12`) → toggle the
device toolbar → choose iPhone 12/13/14 (390px) or similar.

## 5. Publish on GitHub Pages (step by step)

1. Sign in at <https://github.com> (create a free account if needed).
2. Click **+** (top right) → **New repository**.
3. Repository name: **`athar`**. Set it to **Public**. Click **Create repository**.
4. On the new repository page click **uploading an existing file**.
5. Drag **the contents** of the `athar` folder (`index.html`, `style.css`, `script.js`, `data.js`,
   `README.md` and the whole `assets` folder) into the upload area.
   `index.html` must be at the top level of the repository, not inside another folder.
6. Click **Commit changes**.
7. Open the repository's **Settings** tab.
8. In the left sidebar click **Pages**.
9. Under **Build and deployment → Source**, choose **Deploy from a branch**.
10. Under **Branch**, choose **`main`** and folder **`/ (root)`**, then click **Save**.
11. Wait 1–3 minutes. Refresh the Pages settings screen until it shows
    *"Your site is live at https://USERNAME.github.io/athar/"*.
12. Open that HTTPS link and check that the site loads.
13. Test on an **iPhone (Safari)** and an **Android phone (Chrome)**: open the link, browse
    experiences, complete a demo booking, and switch to Arabic.

### Updating the site later

- Edit a file on GitHub (pencil icon) or upload a new version with **Add file → Upload files**.
- Commit the change. GitHub Pages redeploys automatically in about a minute.
- If you still see the old version on your phone, refresh or open the link in a private tab.

## 6. Your public website URL

The URL format is:

```
https://USERNAME.github.io/athar/
```

Replace `USERNAME` with your GitHub username (shown in the top-right menu on GitHub).
You can always find the exact link in **Settings → Pages**.

## 7. Create the QR code for the A1 poster

1. Copy your exact live URL, including `https://` and the trailing `/`.
2. Use any QR generator that exports high-resolution files, for example Canva (**Apps → QR Code**)
   or a free generator that offers **SVG** or a large **PNG** download.
3. Paste the URL and generate the code. Prefer dark brown `#4A2E20` on a light background
   (`#FAF8F4`) for brand consistency; keep strong contrast so phones can scan it.
4. Download as **SVG** (best for print) or PNG at least 1000 × 1000 px.
5. On an A1 poster, print the QR code at **at least 8–10 cm wide**, with a clear white/ivory margin around it.
6. **Test it before printing:** scan with both an iPhone camera and an Android camera.

**Suggested poster text:**

> **Scan to Explore Athar**
> Discover authentic Saudi cultural experiences and try our interactive booking demo.

## 8. Update experiences, prices and images

All listing content is in **`data.js`**. Each experience looks like this:

```js
{
  id: "saudi-coffee-alahsa",          // unique, used in the URL
  category: "food",                   // crafts | food | heritage
  city: "alahsa",                     // alula | diriyah | jeddah | alahsa | abha
  price: 55,                          // SAR per person
  duration: 2,                        // hours (2, 2.5, 3, 3.5 or 4)
  groupMax: 10,                       // max participants
  days: [0, 1, 3, 4, 5, 6],           // weekdays it runs (0 = Sunday)
  times: ["09:00", "16:30"],          // start times
  image: "assets/images/saudi-coffee.svg",
  title: { en: "...", ar: "..." },
  ...
}
```

- **Change a price:** edit `price`. Totals and filters update automatically.
- **Replace an image:** put your photo (JPG/WebP, about 1200 × 900 px, under 300 KB) in
  `assets/images/`, then change `image` to e.g. `"assets/images/saudi-coffee.jpg"`.
  Use relative paths (no leading `/`) so GitHub Pages works.
- **Add an experience:** copy an existing block, give it a new `id`, and edit the fields
  (provide both `en` and `ar` text).
- **Demo dates** are generated automatically from the next weeks based on `days`, so they never go out of date.
- Interface text (buttons, headings) is in the `I18N` object at the top of `script.js`.

## 9. External dependencies and asset licenses

- **Fonts:** Cormorant Garamond, Inter, Amiri and IBM Plex Sans Arabic via Google Fonts
  (SIL Open Font License). If they fail to load, the site falls back to system fonts.
- **Logo:** supplied by the Athar team.
- **Experience images:** original SVG illustrations made for this project. They can be replaced
  with your own licensed photos at any time.
- **Icons:** simple inline SVG line icons written for this project.
- No JavaScript libraries, trackers, analytics, cookies or third-party APIs.

## 10. Privacy and honesty notes

- No payment details, names, emails or phone numbers are requested.
- Demo bookings, favorites, recently viewed items and the language choice are stored only in the
  visitor's own browser (`localStorage`) and never sent anywhere.
- Financial figures on the About page are **hypothetical planning assumptions** from the Athar
  Financial Brief (average price SAR 90, 15% host commission, 6,000 Year-1 bookings,
  SAR 81,000 Year-1 commission revenue, 664 bookings/month break-even, SAR 75,000 funding ask).

## 11. Acceptance test checklist

- [ ] Home page loads; "Try a Demo Booking" visible near the top
- [ ] Header links, footer links and mobile menu work
- [ ] Explore shows 9 cards; search, city, category, price, duration and sort work
- [ ] Experience details open
- [ ] Date, time and participant selection work; total = price × participants
- [ ] Confirming shows the success screen with a booking reference and disclaimer
- [ ] "View Demo Booking" opens the saved booking
- [ ] Host form shows the demo success message
- [ ] Arabic toggle switches text and right-to-left layout
- [ ] Works on iPhone Safari and Android Chrome via the public URL
