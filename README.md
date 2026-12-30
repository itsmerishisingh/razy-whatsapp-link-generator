# RAZY WhatsApp Link Generator

Create a WhatsApp chat link with a prefilled message — for shops, clinics, coaches and small businesses who take enquiries on WhatsApp. Customers tap the link and the chat opens with the message already typed. Runs entirely in the browser.

## Features

- Phone validation with clear fixes: country code required, leading 0 rejected, 7–15 digit international format
- Ready message templates — general enquiry, order, booking and support — fully editable
- Live `wa.me` link with correct URL encoding, one-click copy and a test link
- Ready-to-paste HTML button code for any website, with a live preview and custom label
- Character and word count for the message
- Responsive layout, no sign-up, nothing uploaded

## Tech

- Plain HTML, CSS and JavaScript — no build step, no dependencies
- Pure logic in `src/logic.js` (phone normalisation, link building, HTML escaping), covered by Node tests
- UI wiring in `src/app.js`

## Run locally

```bash
npm start        # serves the folder
# or open index.html in a browser
```

## Test

```bash
npm test         # node --test tests/*.test.js
```

## Project structure

```
index.html      Page markup
styles.css      Styling
src/logic.js    Pure link logic (browser + Node)
src/app.js      UI wiring
tests/          Node test suite for the logic
```

## Author

Rishi Singh — Full Stack Developer | Product & Brand Designer, building **RAZY** (websites, apps & UI/UX).
Portfolio: https://www.razy.dpdns.org

## Licence

MIT — see [LICENSE](LICENSE).
