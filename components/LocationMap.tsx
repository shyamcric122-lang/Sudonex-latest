'use client';
import { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, MessageCircle, Mail, Globe2, Clock } from 'lucide-react';
import { trackLead } from '@/lib/track';

const CID = '1311652171422517817';
const MAPS_URL = `https://www.google.com/maps?cid=${CID}`;
const EMBED_URL = `https://maps.google.com/maps?cid=${CID}&hl=en&z=5&output=embed`;
const WA = 'https://wa.me/918252595013?text=Hi%20Sudonex%2C%20I%20found%20you%20on%20Google%20Maps.';

export default function LocationMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setShow(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="loc-h" className="relative mt-24 max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <p className="section-eyebrow mb-3">Find us</p>
        <h2 id="loc-h" className="font-display text-3xl md:text-4xl font-semibold text-white">
          Where <span className="accent-gradient-text">Sudonex</span> works from
        </h2>
        <p className="mt-3 text-sm text-ink-muted">Verified on Google Maps. Based in India, delivering iGaming software to licensed operators worldwide.</p>
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-bg-deep shadow-[0_0_80px_-30px_rgba(255,102,0,0.45)]">
        <div ref={ref} className="relative h-[420px] md:h-[460px] w-full bg-[#111]">
          {show ? (
            <iframe
              title="Sudonex location on Google Maps"
              src={EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
              style={{ filter: 'invert(92%) hue-rotate(180deg) saturate(0.85) contrast(0.95)' }}
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center text-ink-dim text-sm">
              <span className="flex items-center gap-2"><MapPin size={16} className="text-brand-500" /> Loading map…</span>
            </div>
          )}
          <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
        </div>

        <div className="md:absolute md:left-6 md:top-6 md:w-[340px] p-5 md:rounded-xl bg-[#0b0b0f]/95 md:backdrop-blur border-t md:border border-white/10">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid place-items-center w-9 h-9 rounded-lg bg-brand-500/15 text-brand-500 shrink-0"><MapPin size={18} /></span>
            <div>
              <h3 className="font-display text-base font-semibold text-white">Sudonex</h3>
              <p className="text-xs text-ink-muted">iGaming software development company</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-xs text-ink-muted">
            <li className="flex items-center gap-2"><Globe2 size={13} className="text-purple-400" /> India · serving 17 jurisdictions</li>
            <li className="flex items-center gap-2"><Clock size={13} className="text-purple-400" /> Mon–Sat · replies within 1 business day</li>
            <li className="flex items-center gap-2"><Mail size={13} className="text-purple-400" /><a href="mailto:Sudonexofficial@gmail.com" className="hover:text-white">Sudonexofficial@gmail.com</a></li>
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <a href={WA} target="_blank" rel="noopener noreferrer" onClick={() => trackLead('whatsapp', 'location-map')}
               className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-500 px-3 py-2.5 text-xs font-semibold text-black hover:bg-brand-400 transition-colors">
              <MessageCircle size={14} /> WhatsApp
            </a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-3 py-2.5 text-xs font-semibold text-white hover:border-brand-500/50 hover:text-brand-400 transition-colors">
              <Navigation size={14} /> Open in Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
