import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import {
  BOX_STYLE_INFO,
  CHAPTERS,
  COMPANY_INFO,
  INDUSTRIES,
  LAB_INSTRUMENTS,
  type BoardFinish,
  type BoxStyle,
  type PlyOption,
} from './data/companyData';

const STYLE_IMAGES: Record<BoxStyle, string> = {
  rsc: '/images/box1_1.jpg',
  fol: '/images/serve6_6-1024x653.jpg',
  interlock: '/images/New-Project.jpg',
  cap: '/images/serve3_-1024x653.jpg',
  tray: '/images/serve2_2-1024x653.jpg',
};

const CHAPTER_STAGE = [
  {
    image: '/images/studio-warehouse.jpg',
    badge: 'Est. 1979 • Ankleshwar & Mumbai',
    caption: 'High-Bay Corrugated Packaging & Export Dispatch',
  },
  {
    image: '/images/boxbox2-1024x653.jpg',
    badge: '5-Ply Dual Flute (AB-BB)',
    caption: 'Broad A-Flute Cushioning + Narrow B-Flute Rigidity',
  },
  {
    image: '/images/box1_1.jpg',
    badge: 'Interactive Box Selector',
    caption: 'Export-Grade RSC, Full Overlap, Inter-Locking & Trays',
  },
  {
    image: '/images/New-Project-12.webp',
    badge: 'Zero-Defect In-House Lab',
    caption: 'Lot-by-Lot Test Certificates • B.S., ECT, GSM & Moisture',
  },
  {
    image: '/images/serve7-1024x653.jpg',
    badge: 'Zero-Discharge • 0% Plastic',
    caption: '100% Recyclable Kraft & Duplex Packaging Facility',
  },
  {
    image: '/images/cover.jpg',
    badge: 'Direct Plant Partner',
    caption: 'ISO 9001:2015 Certified • WICMA Registered Member',
  },
];

const BG_SLIDES = [
  '/images/studio-warehouse.jpg',
  '/images/cover.jpg',
  '/images/box1_1.jpg',
  '/images/New-Project.jpg',
];

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [boxStyle, setBoxStyle] = useState<BoxStyle>('rsc');
  const [boardFinish, setBoardFinish] = useState<BoardFinish>('kraft');
  const [ply, setPly] = useState<PlyOption>(5);
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BG_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
    };
  }, []);

  const activeChapterIndex = Math.min(
    CHAPTERS.length - 1,
    Math.floor(scrollProgress * CHAPTERS.length)
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const stageInfo = CHAPTER_STAGE[activeChapterIndex];
  const stageImage = activeChapterIndex === 2 ? STYLE_IMAGES[boxStyle] : stageInfo.image;

  return (
    <div className="relative min-h-screen bg-[#0D1117] text-slate-100">
      {/* FIXED MOVING WAREHOUSE & FACILITY SLIDESHOW BEHIND TRANSLUCENT FROSTED GLASS */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {BG_SLIDES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover animate-kenburns transition-opacity duration-1000 ${
              idx === bgIndex ? 'opacity-70' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[#0D1117]/50 backdrop-blur-[4px]" />
      </div>

      {/* CLEAN TOP HEADER */}
      <header className="fixed top-0 inset-x-0 z-40 border-b border-white/10 bg-[#0D1117]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-md px-2 py-1">
              <img
                src="/images/Navbharat-Packaging-Industries-Private-Limited-1.webp"
                alt="Navbharat Packaging"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </div>
            <span className="hidden md:inline text-[11px] font-mono text-slate-300">
              ISO 9001:2015 • Est. 1979
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-mono text-slate-300">
            {CHAPTERS.map((chap, idx) => (
              <button
                key={chap.id}
                type="button"
                onClick={() => scrollToSection(chap.id)}
                className={`cursor-pointer transition-colors ${
                  idx === activeChapterIndex ? 'text-amber-400 font-semibold' : 'hover:text-white'
                }`}
              >
                {chap.title}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('rfq')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-amber-600 hover:bg-amber-500 text-white transition-colors cursor-pointer"
          >
            Request Quote
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* MAIN SPLIT LAYOUT: SCROLLING CARDS LEFT + STICKY REAL PHOTOGRAPHY STAGE RIGHT */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-24 pb-16 lg:grid lg:grid-cols-12 lg:gap-10 items-start">
        {/* LEFT COLUMN: NARRATIVE CHAPTERS */}
        <main className="lg:col-span-6 space-y-12 sm:space-y-16">
          {/* CHAPTER 1: HERITAGE */}
          <section id="heritage" className="bg-[#131922]/70 backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
              01 • Legacy Since July 4, 1979
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold leading-tight">
              Engineered Corrugated Packaging Since 1979.
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              <strong className="text-white">Navbharat Packaging Industries Pvt. Ltd.</strong> operates a rare{' '}
              <strong className="text-white">fully automatic 5-ply Dual Flute (AB-BB)</strong> line in Ankleshwar, Gujarat—delivering zero-defect export packaging across India.
            </p>

            <div className="rounded-xl overflow-hidden border border-white/15 aspect-[16/9] lg:hidden">
              <img src="/images/studio-warehouse.jpg" alt="Navbharat Packaging Warehouse" className="w-full h-full object-cover" />
            </div>

            <div className="overflow-hidden rounded-lg border border-white/10 py-2 bg-black/25">
              <div className="animate-marquee gap-2.5 px-2">
                {['/images/1.png', '/images/2.png', '/images/3.png', '/images/4.png', '/images/5.png', '/images/6.png', '/images/7.png', '/images/1.png', '/images/2.png', '/images/3.png', '/images/4.png'].map((src, i) => (
                  <img key={`${src}-${i}`} src={src} alt="Facility Equipment" className="h-14 w-24 object-cover rounded border border-white/10 shrink-0" />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                <div className="font-display font-bold text-lg text-amber-400">47+ Yrs</div>
                <div className="text-[11px] text-slate-300">Since 1979</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                <div className="font-display font-bold text-lg">3–9 Ply</div>
                <div className="text-[11px] text-slate-300">Export Grade</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                <div className="font-display font-bold text-lg text-emerald-400">0%</div>
                <div className="text-[11px] text-slate-300">Plastic Used</div>
              </div>
            </div>
          </section>

          {/* CHAPTER 2: DUAL FLUTE ANATOMY */}
          <section id="anatomy" className="bg-[#131922]/70 backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
              02 • Multi-Ply Engineering
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold">
              5-Ply Dual Flute (AB-BB) Architecture
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              Broad <strong className="text-white">A-Flute</strong> cushioning paired with Narrow <strong className="text-white">B-Flute</strong> crush rigidity between high-GSM kraft liners—available in 3, 5, 7, and 9-ply configurations.
            </p>

            <div className="grid grid-cols-4 gap-2">
              {([3, 5, 7, 9] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPly(p)}
                  className={`py-2.5 rounded-lg font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                    ply === p
                      ? 'bg-amber-600 text-white border-amber-500'
                      : 'bg-white/5 text-slate-200 border-white/15 hover:border-white/30'
                  }`}
                >
                  {p}-Ply
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <img src="/images/boxbox2-1024x653.jpg" alt="AB Flute Boards" className="rounded-lg border border-white/15 aspect-[16/10] object-cover" />
              <img src="/images/New-Project-12.webp" alt="Corrugated Production" className="rounded-lg border border-white/15 aspect-[16/10] object-cover" />
            </div>
          </section>

          {/* CHAPTER 3: INTERACTIVE PRODUCT SELECTOR */}
          <section id="configurator" className="bg-[#131922]/70 backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
              03 • Product Architecture
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold">
              Select Style &amp; Liner Finish
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(Object.keys(BOX_STYLE_INFO) as BoxStyle[]).map((styleKey) => (
                <button
                  key={styleKey}
                  type="button"
                  onClick={() => setBoxStyle(styleKey)}
                  className={`p-2.5 rounded-lg text-left border transition-colors cursor-pointer ${
                    boxStyle === styleKey
                      ? 'bg-amber-600/25 border-amber-500 text-amber-200'
                      : 'bg-white/5 border-white/15 text-slate-200 hover:border-white/30'
                  }`}
                >
                  <div className="text-xs font-semibold">{BOX_STYLE_INFO[styleKey].label}</div>
                  <div className="text-[10px] font-mono text-slate-300 mt-0.5">{BOX_STYLE_INFO[styleKey].tag}</div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'kraft', label: 'Kraft Export' },
                  { id: 'duplex', label: 'Duplex Finish' },
                  { id: 'waterproof', label: 'Water-Repellent' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setBoardFinish(f.id)}
                  className={`py-2 px-2 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                    boardFinish === f.id
                      ? 'bg-amber-600 text-white border-amber-500'
                      : 'bg-white/5 text-slate-200 border-white/15'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <img src="/images/box1_1.jpg" alt="Universal Export Boxes" className="rounded-lg border border-white/15 aspect-[4/3] object-cover" />
              <img src="/images/boxbox3_3-1024x653.jpg" alt="Duplex Boxes" className="rounded-lg border border-white/15 aspect-[4/3] object-cover" />
              <img src="/images/serve2_2-1024x653.jpg" alt="Corrugated Trays" className="rounded-lg border border-white/15 aspect-[4/3] object-cover" />
            </div>
          </section>

          {/* CHAPTER 4: ZERO DEFECT LAB */}
          <section id="lab" className="bg-[#131922]/70 backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
              04 • “Zero Defect” Testing Lab
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold">
              Lot-Certified Quality Assurance
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              Every incoming reel is sampled and monitored online across every stage. A calibrated <strong className="text-white">Test Certificate</strong> is issued with every dispatch lot.
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              {LAB_INSTRUMENTS.map((inst) => (
                <div key={inst.name} className="bg-white/5 border border-white/10 rounded-lg p-3">
                  <div className="text-xs font-semibold text-white">{inst.name}</div>
                  <div className="text-[11px] font-mono text-amber-400 mt-0.5">{inst.metric}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-2 pt-1">
              {['/images/1-1.png', '/images/2-1.png', '/images/3-1.png', '/images/4-1.png'].map((src) => (
                <div key={src} className="bg-white rounded-lg p-2 flex items-center justify-center">
                  <img src={src} alt="Quality Pillar" className="h-9 w-auto object-contain" />
                </div>
              ))}
            </div>
          </section>

          {/* CHAPTER 5: SUSTAINABILITY */}
          <section id="sustainability" className="bg-[#0B1D17]/75 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-emerald-400">
              05 • Environmental Responsibility
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold">
              Zero-Discharge &amp; 100% Plastic-Free
            </h2>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Our Ankleshwar GIDC unit operates as a strict zero-discharge plant utilizing 100% recyclable paper materials—with zero plastic used at the facility.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <img src="/images/serve3_-1024x653.jpg" alt="Separate Cap Boxes" className="rounded-lg border border-white/15 aspect-[16/10] object-cover" />
              <img src="/images/serve6_6-1024x653.jpg" alt="Full Overlap Boxes" className="rounded-lg border border-white/15 aspect-[16/10] object-cover" />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {INDUSTRIES.map((ind) => (
                <span key={ind} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-200">
                  {ind}
                </span>
              ))}
            </div>
          </section>

          {/* CHAPTER 6: PARTNER & RFQ */}
          <section id="rfq" className="bg-[#131922]/75 backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
              06 • Direct Plant Quote
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold">
              Request Quote
            </h2>

            <div className="bg-white/5 border border-white/10 rounded-lg px-3.5 py-2.5 text-xs font-mono text-amber-300">
              {BOX_STYLE_INFO[boxStyle].label} • {ply}-Ply • {boardFinish.toUpperCase()}
            </div>

            {rfqSubmitted ? (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <div className="font-display font-bold text-lg">RFQ Submitted</div>
                <p className="text-xs text-slate-300">Our Ankleshwar &amp; Mumbai team will contact you shortly.</p>
                <button
                  type="button"
                  onClick={() => setRfqSubmitted(false)}
                  className="mt-2 px-4 py-2 rounded-lg bg-amber-600 text-white text-xs font-semibold cursor-pointer"
                >
                  New Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRfqSubmitted(true);
                }}
                className="space-y-3"
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <input required type="text" placeholder="Full Name *" className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500" />
                  <input required type="text" placeholder="Company Name *" className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500" />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input required type="email" placeholder="Work Email *" className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500" />
                  <input required type="tel" placeholder="Phone / WhatsApp *" className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500" />
                </div>
                <textarea rows={2} placeholder="Dimensions (L×W×H mm), volume & delivery city..." className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500" />
                <button type="submit" className="w-full py-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs transition-colors cursor-pointer">
                  Submit Quote Request
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Plant:</strong> {COMPANY_INFO.plantAddress}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>HQ:</strong> {COMPANY_INFO.corporateOffice}</span>
              </div>
              <div className="flex flex-wrap gap-4 pt-1 font-mono text-[11px] text-slate-400">
                <span>CIN: {COMPANY_INFO.cin}</span>
                <a href="tel:+919924333797" className="hover:text-amber-400 inline-flex items-center gap-1">
                  <Phone className="w-3 h-3" /> +91 99243 33797
                </a>
                <a href="mailto:npack@navbharatpackaging.com" className="hover:text-amber-400 inline-flex items-center gap-1">
                  <Mail className="w-3 h-3" /> npack@navbharatpackaging.com
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* RIGHT COLUMN: STICKY REAL PHOTOGRAPHY & SPEC SHOWCASE (Replaces naive 3D box) */}
        <aside className="hidden lg:block lg:col-span-6 sticky top-24">
          <div className="bg-[#131922]/65 backdrop-blur-xl border border-white/15 rounded-2xl overflow-hidden shadow-2xl">
            <div className="aspect-[4/3] relative overflow-hidden bg-black/40">
              <img
                key={stageImage}
                src={stageImage}
                alt={stageInfo.caption}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6">
                <div className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
                  {stageInfo.badge}
                </div>
                <div className="text-xl font-display font-bold text-white mt-1">
                  {stageInfo.caption}
                </div>
              </div>
            </div>

            <div className="p-5 flex items-center justify-between text-xs font-mono text-slate-300 border-t border-white/10">
              <span>
                Active Spec: <strong className="text-white">{BOX_STYLE_INFO[boxStyle].label}</strong> • {ply}-Ply
              </span>
              <span className="text-amber-400">
                {activeChapterIndex + 1} / {CHAPTERS.length}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
