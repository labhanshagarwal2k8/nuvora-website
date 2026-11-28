# NUVORA Website — Brand Refresh

Static HTML, CSS and JavaScript website refreshed using the approved NUVORA Website Brand Update Pack.

## Files
- `index.html` — page content and metadata
- `styles.css` — responsive site styles
- `script.js` — mobile navigation, year and enquiry mailto interaction
- `theme/` — NUVORA theme CSS and design tokens
- `assets/logos/` — approved NUVORA SVG logo assets
- `reference/` — supplied brand handoff references

## Preview locally
Open `index.html` in a browser, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to the existing Vercel project
1. Back up the current GitHub repository first.
2. Replace the repository's website files with the contents of this folder. Keep the project root structure exactly as shown.
3. Commit and push to the existing `main` branch.
4. Vercel should automatically create a new deployment from the connected GitHub repository.
5. Check the Vercel deployment preview before confirming the live domain.

## Important notes
- Attendly is labelled as a NUVORA product in pilot development; it is not described as generally available.
- The contact form opens the visitor's email app with a prefilled message. It does not store enquiries or send them through a backend.
- The form now displays a thank-you/instruction message, but cannot confirm that the visitor actually pressed Send.
- No testimonials, customer counts or performance claims have been invented.
- Keep all existing Zoho MX, SPF and DKIM DNS records intact. This website update does not require DNS changes.
