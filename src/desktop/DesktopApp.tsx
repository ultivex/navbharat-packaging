import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { BoxEstimator } from './components/BoxEstimator';
import { ThemeDock } from './components/ThemeDock';
import {
  COMPANY_INFO,
  INDUSTRIES,
  LAB_INSTRUMENTS,
  PLY_SPECS,
  PRODUCTS,
} from './data/companyData';
import { THEMES, type ColorMode, type ThemeId } from './themes';

const BG_SLIDES = [
  '/images/studio-warehouse.jpg',
  '/images/cover.jpg',
  '/images/box1_1.jpg',
  '/images/New-Project.jpg',
];

export default function App() {
  const [themeId, setThemeId] = useState<ThemeId>('classic');
  const [colorMode, setColorMode] = useState<ColorMode>('light');
  const [bgIndex, setBgIndex] = useState(0);
  const [selectedPlyIdx, setSelectedPlyIdx] = useState(1);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [rfqSpec, setRfqSpec] = useState<string>('');
  const [rfqSubmitted, setRfqSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    quantity: '5,000+ Boxes',
    industry: 'Pharmaceuticals',
    notes: '',
  });

  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BG_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  // Apply active theme CSS variables to :root
  useEffect(() => {
    const palette = THEMES[themeId][colorMode];
    const root = document.documentElement;
    root.style.setProperty('--bg', palette.bg);
    root.style.setProperty('--glass', palette.glass);
    root.style.setProperty('--glass-strong', palette.glassStrong);
    root.style.setProperty('--surface', palette.surface);
    root.style.setProperty('--surface-alt', palette.surfaceAlt);
    root.style.setProperty('--text', palette.text);
    root.style.setProperty('--muted', palette.muted);
    root.style.setProperty('--border', palette.border);
    root.style.setProperty('--accent', palette.accent);
    root.style.setProperty('--accent-fg', palette.accentFg);
  }, [themeId, colorMode]);

  const scrollToRfq = (prefillSpec?: string) => {
    if (prefillSpec) setRfqSpec(prefillSpec);
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const categories = ['All', 'Export & Heavy-Duty', 'Specialty & Custom', 'Boards & Trays'];
  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const activePly = PLY_SPECS[selectedPlyIdx];

  return (
    <div className="relative min-h-screen flex flex-col pb-20">
      {/* FIXED FULL-PAGE MOVING BACKGROUND SLIDESHOW BEHIND TRANSLUCENT FROSTED GLASS */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {BG_SLIDES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover animate-kenburns transition-opacity duration-1000 ${
              idx === bgIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Translucent frosted tint so background motion & architecture stay clearly visible */}
        <div
          className="absolute inset-0 backdrop-blur-[3px] transition-colors duration-300"
          style={{ backgroundColor: 'var(--glass)' }}
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        <Navbar onOpenRfq={() => scrollToRfq()} />

        <main className="flex-1">
          {/* HERO SECTION */}
          <section className="relative overflow-hidden border-b" style={{ borderColor: 'var(--border)' }}>
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
              <div className="grid lg:grid-cols-12 gap-8 items-stretch">
                <div
                  className="lg:col-span-6 flex flex-col justify-between space-y-6 rounded-2xl border p-6 sm:p-8 backdrop-blur-xl shadow-lg"
                  style={{
                    backgroundColor: 'var(--glass-strong)',
                    borderColor: 'var(--border)',
                  }}
                >
                <div className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                  ISO 9001:2015 Certified • Established 1979 • Ankleshwar &amp; Mumbai
                </div>

                <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight leading-[1.08]">
                  Precision Corrugated Packaging Since 1979.
                </h1>

                <p className="text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
                  <strong style={{ color: 'var(--text)' }}>Navbharat Packaging Industries Pvt. Ltd.</strong> manufactures 3, 5, 7 &amp; 9-ply export-quality corrugated boxes and boards on our fully automatic <strong style={{ color: 'var(--text)' }}>5-ply Dual Flute (AB-BB)</strong> line—operating as a zero-discharge, 100% plastic-free facility.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToRfq()}
                    className="inline-flex items-center gap-2 text-xs font-semibold px-5 py-3 rounded-lg transition-opacity hover:opacity-90 cursor-pointer"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                  >
                    Request Quote
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href="#products"
                    className="inline-flex items-center gap-2 text-xs font-semibold px-5 py-3 rounded-lg border transition-colors"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                  >
                    Explore Products
                  </a>
                </div>

                <div
                  className="grid grid-cols-3 gap-4 pt-6 border-t"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div>
                    <div className="text-2xl font-display font-bold">47+ Yrs</div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>Industry Legacy</div>
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold">AB-BB</div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>5-Ply Dual Flute</div>
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold">0%</div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>Facility Plastic</div>
                  </div>
                </div>
              </div>

              {/* Real Hero Photography + Clean Ply Strip (Flush-Aligned Height) */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                <div
                  className="rounded-2xl overflow-hidden border flex-1 min-h-[260px] shadow-lg"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  <img
                    src="/images/cover.jpg"
                    alt="Navbharat Packaging Corrugated Manufacturing"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Minimal Wall Strength Bar */}
                <div
                  className="rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-xl shadow-lg"
                  style={{ backgroundColor: 'var(--glass-strong)', borderColor: 'var(--border)' }}
                >
                  <div className="space-y-1">
                    <div className="text-xs font-mono uppercase" style={{ color: 'var(--muted)' }}>
                      {activePly.title} • {activePly.typicalGsm}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>
                      ECT: <strong style={{ color: 'var(--text)' }}>{activePly.ectRange}</strong> • Burst:{' '}
                      <strong style={{ color: 'var(--text)' }}>{activePly.burstRange}</strong>
                    </div>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    {PLY_SPECS.map((spec, idx) => (
                      <button
                        key={spec.ply}
                        type="button"
                        onClick={() => setSelectedPlyIdx(idx)}
                        className="px-2.5 py-1.5 rounded-md text-xs font-mono font-medium border cursor-pointer transition-colors"
                        style={{
                          backgroundColor: selectedPlyIdx === idx ? 'var(--accent)' : 'var(--bg)',
                          color: selectedPlyIdx === idx ? 'var(--accent-fg)' : 'var(--text)',
                          borderColor: selectedPlyIdx === idx ? 'var(--accent)' : 'var(--border)',
                        }}
                      >
                        {spec.ply.replace(' (AB-BB)', '')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MOVING MANUFACTURING & WAREHOUSE GALLERY STRIP */}
        <section className="py-6 border-b overflow-hidden" style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}>
          <div className="animate-marquee gap-4 px-4">
            {[
              '/images/studio-warehouse.jpg',
              '/images/cover.jpg',
              '/images/box1_1.jpg',
              '/images/boxbox2-1024x653.jpg',
              '/images/boxbox3_3-1024x653.jpg',
              '/images/New-Project.jpg',
              '/images/New-Project-12.webp',
              '/images/serve2_2-1024x653.jpg',
              '/images/serve3_-1024x653.jpg',
              '/images/serve6_6-1024x653.jpg',
              '/images/serve7-1024x653.jpg',
              '/images/1.png',
              '/images/2.png',
              '/images/3.png',
              '/images/4.png',
              '/images/5.png',
              '/images/6.png',
              '/images/7.png',
              '/images/studio-warehouse.jpg',
              '/images/cover.jpg',
              '/images/box1_1.jpg',
              '/images/boxbox2-1024x653.jpg',
              '/images/boxbox3_3-1024x653.jpg',
              '/images/New-Project.jpg',
            ].map((src, i) => (
              <div
                key={`${src}-${i}`}
                className="w-56 h-32 rounded-xl overflow-hidden border shrink-0 bg-white"
                style={{ borderColor: 'var(--border)' }}
              >
                <img src={src} alt="Navbharat Packaging Facility & Products" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* FOUR PILLARS GRAPHICS FROM OFFICIAL SITE */}
        <section className="py-12 border-b" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { img: '/images/1-1.png', title: 'ISO 9001:2015 Quality', desc: 'Zero-defect stage monitoring & lot certificates.' },
                { img: '/images/2-1.png', title: '5-Ply Dual Flute Line', desc: 'Fully automatic AB-BB corrugation machinery.' },
                { img: '/images/3-1.png', title: 'Zero-Discharge Plant', desc: '100% recyclable & strictly plastic-free.' },
                { img: '/images/4-1.png', title: 'Urgent Fulfillment', desc: 'Rapid dispatch without disrupting schedules.' },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border p-4 flex items-start gap-3.5"
                  style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                >
                  <img
                    src={pillar.img}
                    alt={pillar.title}
                    className="w-11 h-11 object-contain rounded-md bg-white p-1 border border-black/5 shrink-0"
                  />
                  <div>
                    <h3 className="text-sm font-display font-semibold">{pillar.title}</h3>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCTS SECTION WITH REAL PRODUCT PHOTOS */}
        <section id="products" className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
                Product Catalogue
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold">
                Corrugated Boxes, Boards &amp; Trays
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer"
                  style={{
                    backgroundColor: activeCategory === cat ? 'var(--accent)' : 'var(--surface)',
                    color: activeCategory === cat ? 'var(--accent-fg)' : 'var(--text)',
                    borderColor: activeCategory === cat ? 'var(--accent)' : 'var(--border)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-xl border overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)' }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-[11px] font-mono uppercase mb-1.5" style={{ color: 'var(--muted)' }}>
                      {product.plyOptions.join(' • ')}
                    </div>
                    <h3 className="text-base font-display font-bold leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs mt-2 leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {product.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => scrollToRfq(`${product.name} (${product.plyOptions.join('/')})`)}
                    className="w-full py-2 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    Request Quote
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BOX ESTIMATOR */}
        <BoxEstimator onApplySpecToRfq={(spec) => scrollToRfq(spec)} />

        {/* INFRASTRUCTURE & REAL GALLERY — Translucent Frosted Glass */}
        <section id="infrastructure" className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
            <div
              className="lg:col-span-5 space-y-4 rounded-2xl border p-6 sm:p-7 backdrop-blur-xl shadow-lg"
              style={{
                backgroundColor: 'var(--glass-strong)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                Ankleshwar GIDC Plant
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold">
                Fully Automatic 5-Ply Dual Flute (AB-BB) Line
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                Equipped with multi-color flexo printer slotters, automatic gluing machines, and captive power backup—enabling urgent fulfillment without disrupting scheduled dispatches.
              </p>
              <ul className="space-y-2 pt-2 text-xs">
                {[
                  'Automatic 5-Ply Dual Flute (AB-BB) Corrugator',
                  'Multi-Color Flexo Printer Slotters',
                  'Automatic Gluing & In-House Power Backup',
                  'Zero-Discharge, 100% Plastic-Free Facility',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {[
                { src: '/images/studio-warehouse.jpg', alt: 'Modern Corrugated Warehouse' },
                { src: '/images/New-Project-12.webp', alt: 'Corrugated Board Production' },
                { src: '/images/box1_1.jpg', alt: 'Export Quality Boxes' },
                { src: '/images/serve6_6-1024x653.jpg', alt: 'Heavy Duty Corrugated Cartons' },
              ].map((img) => (
                <div
                  key={img.src}
                  className="rounded-xl overflow-hidden border aspect-[16/10]"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUALITY LAB */}
        <section
          id="quality"
          className="py-20 border-y backdrop-blur-md"
          style={{ backgroundColor: 'var(--glass-strong)', borderColor: 'var(--border)' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
                  In-House Testing Laboratory
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold">
                  “Zero Defect” Quality Control
                </h2>
              </div>
              <div
                className="text-xs font-mono px-3 py-1.5 rounded-lg border"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
              >
                Test Certificate Issued Per Dispatch Lot
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {LAB_INSTRUMENTS.map((inst) => (
                <div
                  key={inst.id}
                  className="rounded-xl border p-5"
                  style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-2" style={{ color: 'var(--muted)' }}>
                    <span>{inst.code}</span>
                    <span>{inst.standard}</span>
                  </div>
                  <h3 className="font-display font-semibold text-base">{inst.name}</h3>
                  <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {inst.purpose}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SUSTAINABILITY & INDUSTRIES */}
        <section id="sustainability" className="py-20 max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
          <div
            className="rounded-xl border p-8 sm:p-10 grid lg:grid-cols-12 gap-8 items-center"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                Environmental Responsibility
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold">
                Zero-Discharge &amp; 100% Plastic-Free Manufacturing
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                Our Ankleshwar manufacturing unit operates as a strict zero-discharge plant using 100% recyclable paper materials with a firm policy against any form of plastic inside the facility.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-3 gap-3 text-center">
              {[
                { v: '0%', l: 'Effluent' },
                { v: '100%', l: 'Recyclable' },
                { v: 'ZERO', l: 'Plastic' },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-lg border p-4"
                  style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                >
                  <div className="text-2xl font-display font-bold">{s.v}</div>
                  <div className="text-[11px] mt-1" style={{ color: 'var(--muted)' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
              Industries Served
            </div>
            <h2 className="text-2xl font-display font-bold mb-6">
              Trusted Across Core Industrial Sectors
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {INDUSTRIES.map((ind) => (
                <div
                  key={ind.name}
                  className="rounded-xl border p-4"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <h3 className="font-display font-semibold text-sm">{ind.name}</h3>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {ind.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & RFQ */}
        <section
          id="contact"
          ref={contactRef}
          className="py-20 border-t backdrop-blur-md"
          style={{ backgroundColor: 'var(--glass-strong)', borderColor: 'var(--border)' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
                  Contact &amp; Locations
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold">
                  Request a Packaging Quote
                </h2>
              </div>

              <div className="space-y-4 text-xs">
                <div className="rounded-xl border p-4" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}>
                  <div className="font-semibold mb-1">Manufacturing Plant (Ankleshwar)</div>
                  <p style={{ color: 'var(--muted)' }}>{COMPANY_INFO.plantAddress}</p>
                </div>
                <div className="rounded-xl border p-4" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}>
                  <div className="font-semibold mb-1">Corporate Office (Mumbai)</div>
                  <p style={{ color: 'var(--muted)' }}>{COMPANY_INFO.corporateOffice}</p>
                </div>
                <div className="rounded-xl border p-4 space-y-1.5" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}>
                  <div className="font-semibold">Leadership &amp; Governance</div>
                  <div style={{ color: 'var(--muted)' }}>
                    CIN: <span className="font-mono">{COMPANY_INFO.cin}</span> • Est. {COMPANY_INFO.incorporationDate}
                  </div>
                  <div style={{ color: 'var(--muted)' }}>
                    Directors: {COMPANY_INFO.leadership.map((l) => `${l.name} (${l.role})`).join(', ')}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-xs font-mono">
                <a href="tel:+919924333797" className="inline-flex items-center gap-1.5 hover:underline">
                  <Phone className="w-3.5 h-3.5" /> +91 99243 33797
                </a>
                <a href="tel:+919820619519" className="inline-flex items-center gap-1.5 hover:underline">
                  <Phone className="w-3.5 h-3.5" /> +91 98206 19519
                </a>
                <a href="mailto:npack@navbharatpackaging.com" className="inline-flex items-center gap-1.5 hover:underline">
                  <Mail className="w-3.5 h-3.5" /> npack@navbharatpackaging.com
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                className="rounded-xl border p-6 sm:p-8"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
              >
                {rfqSubmitted ? (
                  <div className="py-10 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 mx-auto" style={{ color: 'var(--accent)' }} />
                    <h3 className="text-xl font-display font-bold">Quote Request Received</h3>
                    <p className="text-xs max-w-md mx-auto" style={{ color: 'var(--muted)' }}>
                      Thank you, {formState.name || 'Partner'}. Our Ankleshwar &amp; Mumbai engineering desk will respond to {formState.email || 'your email'} shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setRfqSubmitted(false)}
                      className="px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setRfqSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <h3 className="text-lg font-display font-bold">Instant RFQ Form</h3>
                    {rfqSpec && (
                      <div
                        className="rounded-lg border p-3 text-xs font-mono flex items-center justify-between gap-2"
                        style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                      >
                        <span>Spec: {rfqSpec}</span>
                        <button type="button" onClick={() => setRfqSpec('')} className="underline cursor-pointer">
                          Clear
                        </button>
                      </div>
                    )}
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <input
                        required
                        type="text"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Full Name *"
                        className="w-full rounded-lg border px-3.5 py-2.5 text-sm bg-transparent focus:outline-none"
                        style={{ borderColor: 'var(--border)' }}
                      />
                      <input
                        required
                        type="text"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        placeholder="Company Name *"
                        className="w-full rounded-lg border px-3.5 py-2.5 text-sm bg-transparent focus:outline-none"
                        style={{ borderColor: 'var(--border)' }}
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <input
                        required
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="Work Email *"
                        className="w-full rounded-lg border px-3.5 py-2.5 text-sm bg-transparent focus:outline-none"
                        style={{ borderColor: 'var(--border)' }}
                      />
                      <input
                        required
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="Phone / WhatsApp *"
                        className="w-full rounded-lg border px-3.5 py-2.5 text-sm bg-transparent focus:outline-none"
                        style={{ borderColor: 'var(--border)' }}
                      />
                    </div>
                    <textarea
                      rows={3}
                      value={formState.notes}
                      onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                      placeholder="Box dimensions (L×W×H mm), ply preference, monthly volume & delivery location..."
                      className="w-full rounded-lg border px-3.5 py-2.5 text-sm bg-transparent focus:outline-none"
                      style={{ borderColor: 'var(--border)' }}
                    />
                    <button
                      type="submit"
                      className="w-full py-3 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                    >
                      Submit Quote Request
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6 px-4 text-xs backdrop-blur-md" style={{ borderColor: 'var(--border)', color: 'var(--muted)', backgroundColor: 'var(--glass-strong)' }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} {COMPANY_INFO.legalName}</span>
          <span className="font-mono">ISO 9001:2015 • WICMA Member • CIN {COMPANY_INFO.cin}</span>
        </div>
      </footer>
      </div>

      {/* 5 POPULAR THEMES + LIGHT/DARK SWITCHER */}
      <ThemeDock
        themeId={themeId}
        colorMode={colorMode}
        onSelectTheme={setThemeId}
        onToggleMode={() => setColorMode((m) => (m === 'light' ? 'dark' : 'light'))}
      />
    </div>
  );
}
