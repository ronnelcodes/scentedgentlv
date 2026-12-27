# The Scented Gent LV

Static HTML, CSS and JavaScript on Cloudflare Pages. No build step. `main` is the live site.

## Palette
Onyx `#0D0D0D`, Royal Gold `#D4AF37`, Warm Bronze `#B8862B`, Cream `#F7F5F0`, Charcoal `#333333`, white. Set at the top of `styles.css`.

## When a bar leaves the Scentsy store
- Home page picker and five picks: `index.html`
- Scent finder: `PICKS` at the top of `script.js`
- Shelf: the list in `shop.html`

Checked December 26, 2026: Amber & Peach was not in the store, so the site points to White Amber & Teak as the nearest match. When it returns, change the note in `index.html`.

## Store offers on the home page
The "In the store right now" section in `index.html` has two blocks. Each has a `data-until` time and disappears by itself after it. Change the text, prices, links, photos in `assets/now/` and `data-until` when Scentsy posts new offers, usually at the start of the month.

## Forms
`contact.html` and `host.html` post to `functions/api/form.js`, which checks Turnstile, saves to the D1 database and sends an email. Never commit secret values.

## Photos
See `PHOTO-CREDITS.md`.
