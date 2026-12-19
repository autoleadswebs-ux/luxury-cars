import { MessageCircle, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { buildWhatsAppUrl, type VehicleShowcase } from '../data/dealership';

interface ShortlistDrawerProps {
  isOpen: boolean;
  vehicles: VehicleShowcase[];
  onClose: () => void;
  onRemove: (vehicleId: string) => void;
  onSelectVehicle: (vehicle: VehicleShowcase) => void;
}

export function ShortlistDrawer({
  isOpen,
  vehicles,
  onClose,
  onRemove,
  onSelectVehicle,
}: ShortlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const combinedMessage =
    vehicles.length > 0
      ? `Hello, I am interested in checking availability and pricing for the following vehicles:\n${vehicles
          .map((v, i) => `${i + 1}. ${v.brand} ${v.model}`)
          .join('\n')}\nPlease share live details and viewing availability.`
      : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortlist-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <button
        type="button"
        aria-label="Close shortlist drawer"
        onClick={onClose}
        className="absolute inset-0 bg-[#0A0A0B]/70 backdrop-blur-sm"
      />

      <aside className="animate-drawer-slide relative z-10 flex h-full w-full max-w-md flex-col bg-[#0A0A0B] text-[#F4F3EF] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/12 px-6 py-5">
          <div>
            <h3 id="shortlist-title" className="font-display text-2xl font-medium text-[#F7F6F2]">
              Saved Shortlist
            </h3>
            <p className="text-[12px] text-[#A8A49C] tabular-nums">
              {vehicles.length} {vehicles.length === 1 ? 'model' : 'models'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F4F3EF] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {vehicles.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-display text-2xl text-[#F7F6F2]">Your shortlist is empty</p>
              <p className="mt-2 max-w-xs text-[14px] leading-[1.6] text-[#A8A49C]">
                Bookmark models you like from the collection to request availability and pricing in
                a single WhatsApp message.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex h-10 items-center border border-white/25 px-5 text-[13px] font-medium text-[#F4F3EF] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-white/10">
              {vehicles.map((vehicle) => (
                <li key={vehicle.id} className="flex items-center gap-4 py-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectVehicle(vehicle);
                    }}
                    className="h-16 w-22 shrink-0 overflow-hidden bg-[#18181B]"
                  >
                    <img
                      src={vehicle.image}
                      alt={vehicle.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] tracking-[0.06em] text-[#A8A49C]">{vehicle.brand}</p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectVehicle(vehicle);
                      }}
                      className="truncate text-left font-display text-xl font-medium text-[#F7F6F2] transition-colors hover:text-[#C5A059]"
                    >
                      {vehicle.model}
                    </button>
                    <p className="text-[12px] text-[#C5A059]">{vehicle.enquiryLabel}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemove(vehicle.id)}
                    aria-label={`Remove ${vehicle.brand} ${vehicle.model} from shortlist`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#A8A49C] transition-colors hover:text-[#F4F3EF]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {vehicles.length > 0 && (
          <div className="border-t border-white/12 p-6">
            <a
              href={buildWhatsAppUrl(combinedMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#C5A059] px-5 text-[13px] font-semibold tracking-[0.03em] text-[#0A0A0B] transition-colors hover:bg-[#D4B36E]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire All via WhatsApp</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
