import { lazy, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';

// lazy + preload: pages alag chunk me hain, aur site khulte hi background me pehle se load ho jaate hain
const pages = {};
const page = (name, loader) => { const C = lazy(loader); pages[name] = loader; return C; };
const About = page('about', () => import('./pages/About.jsx'));
const Services = page('services', () => import('./pages/Services.jsx'));
const ServiceDetail = page('sd', () => import('./pages/ServiceDetail.jsx'));
const Products = page('products', () => import('./pages/Products.jsx'));
const Technologies = page('tech', () => import('./pages/Technologies.jsx'));
const TechDetail = page('td', () => import('./pages/TechDetail.jsx'));
const Training = page('training', () => import('./pages/Training.jsx'));
const TrainingDetail = page('trd', () => import('./pages/TrainingDetail.jsx'));
const Legal = page('legal', () => import('./pages/Legal.jsx'));
const Career = page('career', () => import('./pages/Career.jsx'));
const Contact = page('contact', () => import('./pages/Contact.jsx'));
const Quote = page('quote', () => import('./pages/Quote.jsx'));
const NotFound = page('nf', () => import('./pages/NotFound.jsx'));

export default function App() {
  useEffect(() => {
    const run = () => Object.values(pages).forEach((load) => load());
    if ('requestIdleCallback' in window) { const id = window.requestIdleCallback(run, { timeout: 3000 }); return () => window.cancelIdleCallback(id); }
    const t = setTimeout(run, 1500);
    return () => clearTimeout(t);
  }, []);
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/products" element={<Products />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/technologies/:slug" element={<TechDetail />} />
        <Route path="/training" element={<Training />} />
        <Route path="/training/:slug" element={<TrainingDetail />} />
        <Route path="/career" element={<Career />} />
        <Route path="/:doc" element={<Legal />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/projects" element={<Navigate to="/contact#portfolio" replace />} />
        <Route path="/pricing" element={<Navigate to="/products#pricing" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
