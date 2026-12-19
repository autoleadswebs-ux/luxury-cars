import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, DEALERSHIP_CONTACT } from '../data/dealership';

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    'Hello, I would like to enquire about available luxury vehicles and pricing.'
  );

  return (
    <>
      <footer className="border-t border-white/10 bg-[#0A0A0B] text-[#F4F3EF]">
        <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-display text-2xl font-semibold tracking-[0.04em] text-[#F7F6F2]"
              >
                {DEALERSHIP_CONTACT.brandName}
              </a>
              <p className="mt-4 max-w-sm text-[14px] leading-[1.7] text-[#A8A49C]">
                Private automotive sourcing and dealership enquiries serving{' '}
                {DEALERSHIP_CONTACT.country}. Confirm exact live inventory, condition reports, and
                pricing directly before making any commitment.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-[12px] font-semibold tracking-[0.12em] text-[#C5A059]">
                Navigation
              </h4>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#CFCBC4]">
                <li>
                  <a href="#collection" className="transition-colors hover:text-[#F4F3EF]">
                    Collection
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#F4F3EF]">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#process" className="transition-colors hover:text-[#F4F3EF]">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-[#F4F3EF]">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-[12px] font-semibold tracking-[0.12em] text-[#C5A059]">
                Direct Enquiries
              </h4>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#CFCBC4]">
                <li>
                  <a
                    href={DEALERSHIP_CONTACT.phoneTel}
                    className="tabular-nums transition-colors hover:text-[#C5A059]"
                  >
                    Phone: {DEALERSHIP_CONTACT.phoneLocal}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums transition-colors hover:text-[#C5A059]"
                  >
                    WhatsApp: {DEALERSHIP_CONTACT.phoneInternational}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-[12px] text-[#8F8B84] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © <span className="tabular-nums">{year}</span> {DEALERSHIP_CONTACT.brandName}. All
              rights reserved.
            </p>
            <p>
              Featured vehicle imagery represents showroom model classes. Verify live stock and
              documentation in person.
            </p>
          </div>
        </div>
      </footer>

      {/* Compact single floating WhatsApp action on mobile/desktop */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A059] bg-[#0A0A0B] text-[#C5A059] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#C5A059] hover:text-[#0A0A0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </>
  );
}
