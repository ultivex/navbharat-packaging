import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenRfq: () => void;
}

export function Navbar({ onOpenRfq }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Products', href: '#products' },
    { label: 'Estimator', href: '#estimator' },
    { label: 'Infrastructure', href: '#infrastructure' },
    { label: 'Quality Lab', href: '#quality' },
    { label: 'Sustainability', href: '#sustainability' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Minimal Top Info Strip */}
      <div
        className="border-b text-[11px] font-mono py-1.5 px-4"
        style={{
          backgroundColor: 'var(--surface-alt)',
          borderColor: 'var(--border)',
          color: 'var(--muted)',
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span>ISO 9001:2015 Certified</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Est. 1979</span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">WICMA Member</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+919924333797" className="hover:underline">
              +91 99243 33797
            </a>
            <a href="mailto:npack@navbharatpackaging.com" className="hidden sm:inline hover:underline">
              npack@navbharatpackaging.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center shrink-0">
          <div className="bg-white rounded-md px-2 py-1 border border-black/5">
            <img
              src="/images/Navbharat-Packaging-Industries-Private-Limited-1.webp"
              alt="Navbharat Packaging Industries Pvt. Ltd."
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium" style={{ color: 'var(--muted)' }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:opacity-100 opacity-85 transition-opacity"
              style={{ color: 'var(--text)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenRfq}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-lg transition-opacity hover:opacity-90 cursor-pointer"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-fg)',
            }}
          >
            Request Quote
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg border"
            style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="lg:hidden border-t px-4 py-4 space-y-2"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium"
              style={{ color: 'var(--text)' }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenRfq();
            }}
            className="w-full mt-2 py-2.5 rounded-lg text-sm font-semibold"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
          >
            Request Quote
          </button>
        </div>
      )}
    </header>
  );
}
