import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { SERVICES } from '../data/site.js';
import { PROGRAMS } from '../data/training.js';
import { submitForm } from '../services/api.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BUDGET = ['Not sure yet', 'Under ₹25,000', '₹25,000 – ₹75,000', '₹75,000 – ₹2,00,000', 'Above ₹2,00,000'];
const TIME = ['Flexible', 'Within 1 month', '1 – 3 months', '3+ months'];
const ROLES = ['Frontend (React)', 'Backend (Node.js)', 'Android (Kotlin)', 'Flutter', 'AI / LLM', 'UI/UX Design', 'Internship', 'Other'];

// Field wrapper (component ke bahar rakha hai, warna har keystroke par input dobara ban jaata aur typing ruk jaati)
function L({ id, label, children, e }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-mute">{label}</label>
      {children}
      {e && <p className="mt-1 text-xs text-red-600">{e}</p>}
    </div>
  );
}

// type: 'contact' | 'quote' | 'career' | 'training'
export default function ContactForm({ type, defaultService = '' }) {
  const quote = type === 'quote';
  const career = type === 'career';
  const training = type === 'training';
  const [v, setV] = useState({ name: '', email: '', subject: '', company: '', service: defaultService, role: '', college: '', consent: false, link: '', budget: '', timeline: '', message: '' });
  const [err, setErr] = useState({});
  const [status, setStatus] = useState('idle');
  const [msg, setMsg] = useState('');
  const [fallback, setFallback] = useState('');

  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  function validate() {
    const e = {};
    if (v.name.trim().length < 2) e.name = 'Please enter your name.';
    if (!EMAIL.test(v.email)) e.email = 'Please enter a valid email.';
    if (type === 'contact' && v.subject.trim().length < 3) e.subject = 'Please add a subject.';
    if (career && !v.role) e.role = 'Please choose an area.';
    if (!career && !training && !v.service) e.service = 'Please choose a service.';
    if (training && !v.service) e.service = 'Please choose a program.';
    if (!v.consent) e.consent = 'Please accept the Privacy Policy and Terms to continue.';
    if (v.message.trim().length < 15) e.message = 'Please write at least 15 characters.';
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErr(e);
    if (Object.keys(e).length) return;
    setStatus('loading');
    try {
      let payload;
      if (quote) payload = { name: v.name, email: v.email, company: v.company, service: v.service, budget: v.budget, timeline: v.timeline, message: v.message };
      else if (training) payload = { name: v.name, email: v.email, program: v.service, college: v.college, message: v.message };
      else if (career) payload = { name: v.name, email: v.email, role: v.role, link: v.link, message: v.message };
      else payload = { name: v.name, email: v.email, subject: v.subject, service: v.service, message: v.message };
      const r = await submitForm(type, payload);
      setFallback(r.fallbackUrl || '');
      setStatus('success');
    } catch (x) {
      setMsg(x.message || 'Something went wrong. Please try again.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-xl border border-lime/50 bg-panel p-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-lime" />
        <h3 className="text-xl font-bold">{fallback ? 'One last step' : 'Message sent'}</h3>
        <p className="mt-2 text-mute">{fallback ? 'Our server is not connected yet. Tap below to send this on WhatsApp.' : 'Thanks. We will reply within one working day.'}</p>
        {fallback && <a href={fallback} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-lg bg-lime px-5 py-3 text-sm font-semibold text-ink">Continue on WhatsApp</a>}
      </div>
    );
  }

  const field = 'w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-fog placeholder:text-mute/60 focus:border-lime focus:outline-none';

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-xl border border-line bg-panel p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <L id="name" label="Name" e={err.name}><input id="name" className={field} value={v.name} onChange={set('name')} autoComplete="name" /></L>
        <L id="email" label="Email" e={err.email}><input id="email" type="email" className={field} value={v.email} onChange={set('email')} autoComplete="email" /></L>
      </div>
      {type === 'contact' && <L id="subject" label="Subject" e={err.subject}><input id="subject" className={field} value={v.subject} onChange={set('subject')} /></L>}
      {quote && <L id="company" label="Company (optional)"><input id="company" className={field} value={v.company} onChange={set('company')} /></L>}
      {career ? (
        <>
          <L id="role" label="Area you want to work in" e={err.role}>
            <select id="role" className={field} value={v.role} onChange={set('role')}><option value="">Select an area</option>{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
          </L>
          <L id="link" label="Portfolio or GitHub link (optional)"><input id="link" className={field} value={v.link} onChange={set('link')} placeholder="https://" /></L>
        </>
      ) : training ? (
        <>
          <L id="service" label="Program" e={err.service}>
            <select id="service" className={field} value={v.service} onChange={set('service')}><option value="">Select a program</option>{PROGRAMS.map((p) => <option key={p.slug} value={p.title}>{p.title}</option>)}</select>
          </L>
          <L id="college" label="College, company or qualification (optional)"><input id="college" className={field} value={v.college} onChange={set('college')} /></L>
        </>
      ) : (
        <L id="service" label="Service needed" e={err.service}>
          <select id="service" className={field} value={v.service} onChange={set('service')}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
            <option value="Custom Software Development">Custom Software Development</option>
            <option value="Other">Other</option>
          </select>
        </L>
      )}
      {quote && (
        <div className="grid gap-4 md:grid-cols-2">
          <L id="budget" label="Budget (optional)"><select id="budget" className={field} value={v.budget} onChange={set('budget')}><option value="">Select</option>{BUDGET.map((b) => <option key={b}>{b}</option>)}</select></L>
          <L id="timeline" label="Timeline (optional)"><select id="timeline" className={field} value={v.timeline} onChange={set('timeline')}><option value="">Select</option>{TIME.map((b) => <option key={b}>{b}</option>)}</select></L>
        </div>
      )}
      <L id="message" label={quote ? 'Project details' : career ? 'About you and your experience' : training ? 'Your goal or questions' : 'Message'} e={err.message}>
        <textarea id="message" rows="5" className={field} value={v.message} onChange={set('message')} placeholder={career ? 'Tell us about your skills and what you want to work on.' : 'What do you want to build, and for whom?'} />
      </L>
      <div>
        <label className="flex items-start gap-2 text-sm text-mute">
          <input type="checkbox" checked={v.consent} onChange={(e) => setV({ ...v, consent: e.target.checked })} className="mt-1 h-4 w-4 shrink-0 accent-[#1A5FD0]" />
          <span>I agree to the <Link to="/privacy-policy" target="_blank" className="text-lime underline">Privacy Policy</Link> and <Link to="/terms-and-conditions" target="_blank" className="text-lime underline">Terms and Conditions</Link>.</span>
        </label>
        {err.consent && <p className="mt-1 text-xs text-red-600">{err.consent}</p>}
      </div>
      {status === 'error' && <p role="alert" className="flex items-center gap-2 text-sm text-red-600"><AlertCircle className="h-4 w-4" />{msg}</p>}
      <button type="submit" disabled={status === 'loading'} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-lime to-sky-500 px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110 disabled:opacity-60">
        {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
        {quote ? 'Request quote' : career ? 'Send application' : training ? 'Send enquiry' : 'Send message'}
      </button>
    </form>
  );
}
