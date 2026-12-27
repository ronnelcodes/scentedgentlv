# The Scented Gent LV

Static HTML, CSS and JavaScript on Cloudflare Pages. No build step. `main` is the live site.

## Palette
Espresso `#30231D` (signature), Copper `#B87333`, Sandalwood `#C6A58B`, Warm Stone `#8D8982`, Cashmere Cream `#F1E7DA`, white behind product photos. Set at the top of `styles.css`. Copper is for lines and accents; small text uses Espresso or the darker `--copper-text`.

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

## Thank-you message and automatic reply
After someone sends the form they see a thank-you with what happens next. The site also emails them a short automatic reply
from this brand's public address, using the same Cloudflare Email Sending settings as the notification email. Sending to customers
needs the Workers Paid plan and this domain set up under Email Sending. Until then the form still works and the reply is skipped.
The Cloudflare logs show "auto_reply sent" or the reason it failed. Set the variable AUTO_REPLY to off to stop it.
