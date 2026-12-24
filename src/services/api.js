import { SITE } from '../data/site.js';

const API_URL = import.meta.env.VITE_API_URL || '';

// Backend ke liye: POST {API_URL}/api/contact  aur  /api/quote  (JSON)
// Response: { ok: true } ya { ok: false, message }
export async function submitForm(type, payload) {
  if (!API_URL) {
    // Backend nahi hai to WhatsApp fallback
    const lines = Object.entries(payload).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    const text = encodeURIComponent(`New ${type} request\n` + lines.join('\n'));
    return { ok: true, fallbackUrl: `https://wa.me/${SITE.whatsapp}?text=${text}` };
  }
  const res = await fetch(`${API_URL}/api/${type}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return { ok: true };
}
