# Update (patch) - kaise lagana hai

1. Is zip ko **apne project folder me extract karo** (jahan `package.json` hai). Pehle wale me hi.
2. Windows poochhe "Replace files" to **Replace** chuno.
3. `npm run dev` chalte raho, ya dobara chalao. Naya package install nahi karna.

## Isme kya nahi hai (aapki cheezein safe hain)
- `src/data/images.js` (aapki images ke paths)
- `public/images/` (aapki images)
- `src/data/site.js` (aapka content)

## Naya kya hai
- `public/images/gen/` : 49 built-in illustrations. Jis key ki image aapne `images.js` me nahi daali, wahan apne aap ye dikhengi. Aapki image hamesha pehle aati hai.
- `src/data/details.js` : service aur technology pages ka detail text.
- Logo bada, menu ka rang tez aur selected link underline ke saath, Home se "Selected work" hata, Services me images 1-2 (Web Development me 3).
