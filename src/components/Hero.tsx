import { ArrowDownRight, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppUrl, DEALERSHIP_CONTACT, HERO_MEDIA } from '../data/dealership';

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const heroWhatsappUrl = buildWhatsAppUrl(
    'Hello, I would like to request your current available luxury vehicles, prices, and viewing schedule.'
  );

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(DEALERSHIP_CONTACT.phoneLocal);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0A0A0B]"
    >
      {/* Background photographic canvas */}
      <div className="absolute inset-0">
        {!imageFailed ? (
          <img
            src={HERO_MEDIA.image}
            alt={HERO_MEDIA.alt}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-[68%_center] sm:object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#1B1A17] via-[#0E0E10] to-[#0A0A0B]" />
        )}

        {/* Measured directional scrim ensuring WCAG AA contrast for typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/92 via-[#0A0A0B]/68 to-[#0A0A0B]/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/88 via-transparent to-[#0A0A0B]/45"
        />
      </div>

      {/* Top breathing offset for fixed header */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Center hero narrative */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-[12px] font-medium tracking-[0.14em] text-[#C5A059]">
            <span aria-hidden="true" className="h-px w-8 bg-[#C5A059]" />
            <span>Nigeria</span>
            <span aria-hidden="true" className="text-[#C5A059]/60">
              ·
            </span>
            <span>Luxury Automotive Concierge</span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.65rem,5.4vw,4.75rem)] font-medium leading-[1.06] tracking-[-0.01em] text-[#F7F6F2] text-balance">
            Distinguished Automobiles, Curated for Private Acquisition
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#CFCBC4] sm:text-[16px]">
            Explore flagship SUVs and executive sedans with direct sourcing, verified in-person
            inspection, and discreet private viewings. Speak directly with our desk for live stock
            availability and pricing.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#collection"
              className="inline-flex h-12 items-center justify-center gap-2.5 bg-[#F4F3EF] px-7 text-[13px] font-semibold tracking-[0.04em] text-[#0A0A0B] transition-colors duration-200 hover:bg-[#C5A059] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
            >
              <span>Browse Cars</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={heroWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2.5 border border-white/30 bg-[#0A0A0B]/40 px-7 text-[13px] font-medium tracking-[0.04em] text-[#F4F3EF] backdrop-blur-sm transition-colors duration-200 hover:border-[#C5A059] hover:text-[#C5A059] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom architectural anchor strip */}
      <div className="relative z-10 border-t border-white/12 bg-[#0A0A0B]/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#CFCBC4]">
            <a
              href={DEALERSHIP_CONTACT.phoneTel}
              className="inline-flex items-center gap-2 font-medium text-[#F4F3EF] tabular-nums transition-colors hover:text-[#C5A059] whitespace-nowrap shrink-0"
            >
              <Phone className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
              <span>{DEALERSHIP_CONTACT.phoneLocal}</span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-white/25">
              ·
            </span>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.03em] text-[#B8B4AC] transition-colors hover:text-[#C5A059] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A059]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                  <span className="text-[#C5A059]">Number copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy phone</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 text-[12px] tracking-[0.04em] text-[#A8A49C]">
            <span>Featured spotlight</span>
            <span aria-hidden="true" className="text-[#C5A059]/70">
              ·
            </span>
            <span className="text-[#E8E6E1]">{HERO_MEDIA.spotlightModel}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
