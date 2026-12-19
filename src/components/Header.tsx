import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, DEALERSHIP_CONTACT } from '../data/dealership';

interface HeaderProps {
  shortlistCount: number;
  onOpenShortlist: () => void;
}

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ shortlistCount, onOpenShortlist }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerWhatsappUrl = buildWhatsAppUrl(
    'Hello, I visited your luxury car dealership website and would like to enquire about currently available vehicles and pricing.'
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0A0A0B]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#0A0A0B]/80 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line display wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.04em] text-[#F4F3EF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A059]"
        >
          {DEALERSHIP_CONTACT.brandName}
        </a>

        {/* Zone 2: Four concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[13px] font-medium tracking-[0.04em] text-[#D7D4CE] transition-colors duration-200 hover:text-[#F4F3EF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A059]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C5A059] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={headerWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center border border-[#C5A059] bg-[#C5A059] px-5 py-2.5 text-[12px] font-semibold tracking-[0.05em] text-[#0A0A0B] transition-colors duration-200 hover:bg-[#D4B36E] hover:border-[#D4B36E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F3EF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
          >
            WhatsApp Enquiry
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center text-[#F4F3EF] md:hidden whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A059]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A0A0B] px-5 py-6 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/10 py-3.5 text-sm font-medium tracking-[0.03em] text-[#E8E6E1] transition-colors hover:text-[#C5A059]"
              >
                {link.label}
              </a>
            ))}
            {shortlistCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenShortlist();
                }}
                className="border-b border-white/10 py-3.5 text-left text-sm font-medium tracking-[0.03em] text-[#C5A059]"
              >
                Saved Shortlist ({shortlistCount})
              </button>
            )}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={headerWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center bg-[#C5A059] px-5 text-xs font-semibold tracking-[0.06em] text-[#0A0A0B] transition-colors hover:bg-[#D4B36E]"
            >
              WhatsApp Enquiry
            </a>
            <a
              href={DEALERSHIP_CONTACT.phoneTel}
              className="inline-flex h-11 w-full items-center justify-center border border-white/25 px-5 text-xs font-medium tracking-[0.05em] text-[#F4F3EF] tabular-nums transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
            >
              Call {DEALERSHIP_CONTACT.phoneLocal}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
