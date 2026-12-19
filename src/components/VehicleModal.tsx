import { Bookmark, Car, MessageCircle, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  DEALERSHIP_CONTACT,
  type VehicleShowcase,
} from '../data/dealership';

interface VehicleModalProps {
  vehicle: VehicleShowcase | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleShortlist: (vehicleId: string) => void;
}

export function VehicleModal({
  vehicle,
  isSaved,
  onClose,
  onToggleShortlist,
}: VehicleModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [vehicle?.id]);

  useEffect(() => {
    if (!vehicle) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Hello, I am interested in the ${vehicle.brand} ${vehicle.model}. Please confirm current availability, model year, mileage, condition, and asking price.`
  );

  const specs = [
    { label: 'Body Style', value: vehicle.bodyStyle },
    { label: 'Featured Finish', value: vehicle.exteriorFinish },
    { label: 'Powertrain Class', value: vehicle.powertrain },
    { label: 'Drivetrain', value: vehicle.drivetrain },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Seating Capacity', value: vehicle.seating },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close vehicle details"
        onClick={onClose}
        className="absolute inset-0 bg-[#0A0A0B]/80 backdrop-blur-sm"
      />

      {/* Modal panel */}
      <div className="animate-modal-reveal relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#FFFFFF] text-[#111113] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#0A0A0B]/80 text-[#F4F3EF] transition-colors hover:border-[#C5A059] hover:text-[#C5A059] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Image */}
          <div className="relative aspect-[4/3] bg-[#141416] md:col-span-6 md:aspect-auto md:min-h-[460px]">
            {!imgFailed ? (
              <img
                src={vehicle.image}
                alt={vehicle.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#232327] to-[#0A0A0B] p-8 text-center">
                <Car className="h-10 w-10 text-[#C5A059]" aria-hidden="true" />
                <p className="mt-3 font-display text-2xl text-[#F4F3EF]">
                  {vehicle.brand} {vehicle.model}
                </p>
              </div>
            )}
          </div>

          {/* Contiguous detail & enquiry module */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-[12px] tracking-[0.06em] text-[#8C6B28]">
                <span>{vehicle.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{vehicle.category}</span>
              </div>

              <h3
                id="vehicle-modal-title"
                className="mt-2 font-display text-[32px] font-medium leading-[1.1] text-[#0A0A0B]"
              >
                {vehicle.model}
              </h3>

              <p className="mt-3 text-[14px] leading-[1.65] text-[#59554E]">
                {vehicle.summary}
              </p>

              <dl className="mt-6 divide-y divide-[#E8E5DE] border-y border-[#E8E5DE]">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-[13px]"
                  >
                    <dt className="text-[#6E6A63]">{spec.label}</dt>
                    <dd className="text-right font-medium text-[#111113] tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-5 space-y-2 text-[13px] leading-[1.55] text-[#4E4A44]">
                {vehicle.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5">
                    <span aria-hidden="true" className="text-[#8C6B28]">
                      —
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[12px] leading-[1.6] text-[#6E6A63]">
                Representative model overview. Confirm exact unit availability, year, mileage,
                customs documents, and final asking price directly prior to inspection.
              </p>
            </div>

            <div className="mt-7 space-y-3 border-t border-[#E5E2DC] pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] tracking-[0.05em] text-[#6E6A63]">Pricing</span>
                <span className="font-display text-xl font-medium text-[#0A0A0B]">
                  {vehicle.enquiryLabel}
                </span>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 bg-[#0A0A0B] px-5 text-[13px] font-semibold tracking-[0.03em] text-[#F4F3EF] transition-colors hover:bg-[#8C6B28]"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                <span>WhatsApp About This Model</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={DEALERSHIP_CONTACT.phoneTel}
                  className="inline-flex h-10 items-center justify-center gap-1.5 border border-[#D4D0C8] px-3 text-[12px] font-medium text-[#111113] transition-colors hover:border-[#0A0A0B] tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{DEALERSHIP_CONTACT.phoneLocal}</span>
                </a>

                <button
                  type="button"
                  onClick={() => onToggleShortlist(vehicle.id)}
                  className={`inline-flex h-10 items-center justify-center gap-1.5 border px-3 text-[12px] font-medium transition-colors ${
                    isSaved
                      ? 'border-[#8C6B28] bg-[#FAF8F3] text-[#8C6B28]'
                      : 'border-[#D4D0C8] text-[#111113] hover:border-[#0A0A0B]'
                  }`}
                >
                  <Bookmark
                    className="h-3.5 w-3.5"
                    fill={isSaved ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? 'Saved' : 'Shortlist'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
