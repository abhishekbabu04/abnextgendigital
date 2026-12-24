# ABNextGen SEO deployment notes

## Primary domain

The preferred public/SEO domain is `https://www.abnextgen.in`. The Vercel deployment hostname `https://abnextgendigital.vercel.app` is configured to permanently redirect to the same path on the primary domain.

## Deploy karne se pehle

- Vercel Project → Settings → Environment Variables mein `SITE_URL` add karo.
- Value exactly `https://www.abnextgen.in` rakho (trailing slash ke bina).
- Environment: Production (Preview mein bhi set kar sakte ho agar preview sitemap ko production domain par point karwana hai).
- Changes deploy karo. Build ke waqt `dist/sitemap.xml` aur `dist/robots.txt` generate honge; dono mein primary domain use hoga.

## Deploy ke baad verify karo

- `https://www.abnextgen.in/robots.txt`
- `https://www.abnextgen.in/sitemap.xml`
- `https://abnextgendigital.vercel.app/` should permanently redirect to `https://www.abnextgen.in/`. Nested paths should preserve their path.

Google Search Console mein preferred domain ki sitemap URL submit karo: `https://www.abnextgen.in/sitemap.xml`.

Note: Existing site architecture aur UI rebuild nahi ki gayi. Schema Markup ko jaan-boojhkar skip kiya gaya hai.


## Google site name and favicon updates
- Homepage includes WebSite and Organization structured data naming the brand ABNextGen Digital.
- Favicon is available at 48x48 and 192x192 using the existing ABNextGen logo.
- Page titles use the format: ABNextGen Digital | Page topic.
- Google chooses the displayed site name and favicon; changes may take time after recrawling and are not guaranteed.
