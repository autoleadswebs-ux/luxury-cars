import { ArrowUpRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEALERSHIP_CONTACT,
  PROCESS_STEPS,
  SERVICE_PILLARS,
} from '../data/dealership';

export function ServicesSection() {
  const consultationUrl = buildWhatsAppUrl(
    'Hello, I would like to arrange a private consultation regarding vehicle sourcing or inspection.'
  );

  return (
    <>
      {/* Alternating obsidian band: Services */}
      <section id="services" className="bg-[#0A0A0B] py-20 text-[#F4F3EF] sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#C5A059]">
                Concierge Services
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.1] tracking-[-0.01em] text-[#F7F6F2] text-balance">
                Buying Guidance Built on Clarity and Discretion
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-[#BAB6AE]">
                Acquiring a flagship vehicle should be straightforward, transparent, and unhurried.
                Every conversation begins directly with our sales desk on{' '}
                <span className="tabular-nums text-[#F4F3EF]">{DEALERSHIP_CONTACT.phoneLocal}</span>
                .
              </p>

              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-12 items-center gap-2.5 border border-[#C5A059] px-6 text-[13px] font-medium tracking-[0.04em] text-[#C5A059] transition-colors duration-200 hover:bg-[#C5A059] hover:text-[#0A0A0B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <span>Speak With Our Desk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-white/12 border-y border-white/12">
                {SERVICE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-2">
                      <span className="font-display text-2xl font-medium text-[#C5A059] tabular-nums">
                        {pillar.index}.
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-[26px] font-medium leading-snug text-[#F7F6F2]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-[15px] leading-[1.7] text-[#BAB6AE]">
                        {pillar.description}
                      </p>
                      <p className="mt-3 text-[12px] tracking-[0.04em] text-[#C5A059]/90">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process band */}
      <section id="process" className="border-t border-white/10 bg-[#111113] py-20 text-[#F4F3EF]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#C5A059]">
                How It Works
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.65rem)] font-medium leading-[1.12] text-[#F7F6F2]">
                Three Clear Steps to Handover
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-[1.6] text-[#A8A49C]">
              Inspect physically and verify documentation thoroughly before making any deposit or
              final payment.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="border-t border-white/20 pt-6">
                <span className="font-display text-3xl font-medium text-[#C5A059] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#F7F6F2]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#B8B4AC]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
