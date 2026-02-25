# Nautilus Hotel Doral (Portfolio Project)

Luxury boutique hotel website built with **HTML, CSS, and Vanilla JS** to showcase a conversion-focused, responsive hospitality experience.

## Project goals
- Present a realistic premium hotel brand.
- Drive direct bookings through clear CTAs (Book / WhatsApp / Call).
- Demonstrate frontend quality for portfolio/recruiter review.

## Pages
- `index.html` (Home)
- `rooms.html`
- `services.html`
- `gallery.html`
- `about.html`
- `contact.html`
- `reservation.html`
- `404.html`

## Stack and decisions
- **No dependencies**: portable and easy to deploy.
- **Mobile-first UI** with sticky mobile CTA bar.
- **Structured mock data** in `assets/js/data.js` (future API-ready).
- **Modular JS**:
  - `main.js` for navigation, rendering, and UI behavior.
  - `forms.js` for validation and simulated booking flow.
- **SEO basics**: metadata + Open Graph + JSON-LD Hotel schema.
- **Accessibility**: semantic HTML, labels, aria states, focus styles.
- **Performance-minded**: lazy-loading images and lightweight scripts.

## Run locally
Because this is a static multipage site, serve it with a local server:

```bash
python3 -m http.server 8000
```

Then open:
- `http://localhost:8000/index.html`

## Deployment
### Netlify
1. Push repository to GitHub.
2. In Netlify, import the repo.
3. Build command: *(leave empty)*
4. Publish directory: `/`
5. Deploy.

### Vercel
1. Import repository in Vercel.
2. Framework preset: `Other`.
3. Build command: *(leave empty)*
4. Output directory: `/`
5. Deploy.

## Suggested next improvements
- Add real booking backend and availability API.
- Add bilingual support (EN/ES).
- Optimize images with local WebP assets.
- Add analytics and conversion tracking.
- Add room detail pages with richer media.
