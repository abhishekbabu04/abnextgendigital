# ABNextGen – Frontend (React + Vite + Tailwind + GSAP)

## Run
```
npm install
npm run dev
```
Build: `npm run build`

## Pages (routes)
/ , /about , /services , /services/:slug (19 pages), /products , /technologies , /technologies/:slug (12 pages), /projects , /pricing , /career , /contact , /quote

## Images
`IMAGE_GUIDE.md` dekho. Saari images `public/img/` me (WebP). Mapping `src/data/images.js` me.

## Content edit
Sab text, services, products, technologies, FAQ, projects `src/data/site.js` me hain.
Projects abhi **placeholders** hain. Social links `SITE.social` me daalo.

## Animations (GSAP)
- Home hero slider: `src/components/HeroSlider.jsx`
- Technologies scroll: `src/components/TechMarquee.jsx`
- Scroll reveal (`.reveal` class) aur menu animation: `src/components/Layout.jsx`

## Backend jodna (MERN)
1. `.env` banao: `VITE_API_URL=http://localhost:5000`
2. Express me 2 endpoints (JSON):
   - `POST /api/contact` → `{ name, email, subject, service, message }`
   - `POST /api/quote` → `{ name, email, company, service, budget, timeline, message }`
   - Success: 200 `{ ok: true }`. Error: 4xx `{ message: "..." }`
3. CORS enable karo. Jab tak `VITE_API_URL` khali hai, forms WhatsApp fallback use karte hain.
Saari API calls `src/services/api.js` me hain.

## Legal, Training aur Security
- Privacy Policy, Terms, Refund Policy ka text: `src/data/legal.js` (live karne se pehle kisi jaankar se padhwa lo).
- Training programs aur tracks (duration waghera): `src/data/training.js`.
- Forms me consent checkbox hai (Privacy + Terms).
- `vercel.json` me security headers + CSP hai. Jab backend API jodo to CSP ke `connect-src` me API ka domain add karo.
- Fonts site se hi load hote hain (Google Fonts nahi). Naye packages ke liye extract ke baad `npm install` chalao.
- Runtime error ya chunk load fail hone par white screen ki jagah "Reload" wala message aata hai (`ErrorBoundary`).
