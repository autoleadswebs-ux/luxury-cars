import { ArrowUpRight, Bookmark, Car, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  buildWhatsAppUrl,
  VEHICLE_CATEGORIES,
  VEHICLE_SHOWCASE,
  type VehicleCategory,
  type VehicleShowcase,
} from '../data/dealership';

interface CollectionSectionProps {
  shortlistIds: string[];
  onToggleShortlist: (vehicleId: string) => void;
  onSelectVehicle: (vehicle: VehicleShowcase) => void;
  onOpenShortlist: () => void;
}

export function CollectionSection({
  shortlistIds,
  onToggleShortlist,
  onSelectVehicle,
  onOpenShortlist,
}: CollectionSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory>('All');
  const [query, setQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredVehicles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return VEHICLE_SHOWCASE.filter((vehicle) => {
      const matchesCategory =
        selectedCategory === 'All' || vehicle.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        vehicle.brand.toLowerCase().includes(normalized) ||
        vehicle.model.toLowerCase().includes(normalized) ||
        vehicle.bodyStyle.toLowerCase().includes(normalized) ||
        vehicle.exteriorFinish.toLowerCase().includes(normalized)
      );
    });
  }, [selectedCategory, query]);

  const sourcingWhatsappUrl = buildWhatsAppUrl(
    'Hello, I am looking to source a specific luxury vehicle. Here are my preferred make, model, year, and budget:'
  );

  return (
    <section id="collection" className="bg-[#FFFFFF] text-[#111113] py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Editorial section header */}
        <div className="flex flex-col gap-6 border-b border-[#E5E2DC] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#8C6B28]">
              Featured Collection
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.01em] text-[#0A0A0B] text-balance">
              Representative Flagship Models
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#59554E]">
              Every model shown below reflects the class of vehicles handled through our sourcing
              and showroom desk. Contact us directly to confirm exact live inventory, model years,
              mileage, and current asking prices.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenShortlist}
              className="inline-flex h-11 items-center gap-2 border border-[#D4D0C8] px-4 text-[13px] font-medium text-[#111113] transition-colors duration-200 hover:border-[#0A0A0B] hover:bg-[#F7F6F3] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6B28]"
            >
              <Bookmark className="h-4 w-4 text-[#8C6B28]" aria-hidden="true" />
              <span>Shortlist</span>
              <span className="tabular-nums text-[#59554E]">({shortlistIds.length})</span>
            </button>
          </div>
        </div>

        {/* Interactive filter bar */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter vehicles by category"
            className="flex flex-wrap items-center gap-2"
          >
            {VEHICLE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`h-10 px-4 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6B28] ${
                    isActive
                      ? 'bg-[#0A0A0B] text-[#F4F3EF]'
                      : 'bg-[#F3F1ED] text-[#4E4A44] hover:bg-[#E7E4DD] hover:text-[#0A0A0B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6A63]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search make or model"
              aria-label="Search featured vehicles by make or model"
              className="h-10 w-full border border-[#D9D5CE] bg-[#FFFFFF] pl-10 pr-4 text-[13px] text-[#111113] placeholder:text-[#78746D] transition-colors focus:border-[#0A0A0B] focus:outline-none"
            />
          </div>
        </div>

        {/* Vehicle showcase grid */}
        {filteredVehicles.length === 0 ? (
          <div className="mt-12 border border-[#E5E2DC] bg-[#F7F6F3] px-6 py-16 text-center">
            <p className="font-display text-2xl font-medium text-[#0A0A0B]">
              No matching models in this view
            </p>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[#59554E]">
              Try resetting your search filter, or message our concierge directly to source the
              exact vehicle you have in mind.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="inline-flex h-10 items-center justify-center border border-[#0A0A0B] px-5 text-[13px] font-medium text-[#0A0A0B] transition-colors hover:bg-[#0A0A0B] hover:text-[#FFFFFF]"
              >
                Reset Filters
              </button>
              <a
                href={sourcingWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center bg-[#0A0A0B] px-5 text-[13px] font-medium text-[#F4F3EF] transition-colors hover:bg-[#232327]"
              >
                Request Custom Sourcing
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredVehicles.map((vehicle) => {
              const saved = shortlistIds.includes(vehicle.id);
              const imgError = failedImages[vehicle.id];

              return (
                <article
                  key={vehicle.id}
                  className="group flex flex-col border-b border-[#E5E2DC] pb-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181B]">
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle)}
                      className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6B28]"
                      aria-label={`View details for ${vehicle.brand} ${vehicle.model}`}
                    >
                      {!imgError ? (
                        <img
                          src={vehicle.image}
                          alt={vehicle.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [vehicle.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#232327] to-[#0E0E10] px-6 text-center text-[#CFCBC4]">
                          <Car className="h-8 w-8 text-[#C5A059]" aria-hidden="true" />
                          <span className="mt-3 font-display text-xl text-[#F4F3EF]">
                            {vehicle.brand} {vehicle.model}
                          </span>
                        </div>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleShortlist(vehicle.id)}
                      aria-pressed={saved}
                      aria-label={
                        saved
                          ? `Remove ${vehicle.brand} ${vehicle.model} from shortlist`
                          : `Save ${vehicle.brand} ${vehicle.model} to shortlist`
                      }
                      className={`absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                        saved
                          ? 'border-[#C5A059] bg-[#C5A059] text-[#0A0A0B]'
                          : 'border-white/25 bg-[#0A0A0B]/70 text-[#F4F3EF] backdrop-blur-sm hover:border-[#C5A059] hover:text-[#C5A059]'
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={saved ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Clean unboxed metadata */}
                  <div className="mt-5 flex items-center gap-2 text-[12px] tracking-[0.04em] text-[#6E6A63]">
                    <span>{vehicle.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span>{vehicle.bodyStyle}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectVehicle(vehicle)}
                    className="mt-1.5 text-left font-display text-[26px] font-medium leading-snug text-[#0A0A0B] transition-colors group-hover:text-[#8C6B28] focus-visible:outline-none"
                  >
                    {vehicle.model}
                  </button>

                  <p className="mt-2 line-clamp-2 text-[14px] leading-[1.6] text-[#59554E]">
                    {vehicle.summary}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <span className="text-[13px] font-medium text-[#111113]">
                      {vehicle.enquiryLabel}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.02em] text-[#8C6B28] transition-colors hover:text-[#0A0A0B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8C6B28]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}

            {/* Bespoke sourcing card balancing the 3x2 grid when showing All */}
            {selectedCategory === 'All' && !query.trim() && (
              <article className="flex flex-col justify-between bg-[#0A0A0B] p-8 text-[#F4F3EF] sm:p-9">
                <div>
                  <p className="text-[12px] font-medium tracking-[0.14em] text-[#C5A059]">
                    Bespoke Sourcing
                  </p>
                  <h3 className="mt-4 font-display text-[32px] font-medium leading-[1.12] text-[#F7F6F2] text-balance">
                    Looking for a Specific Model or Trim?
                  </h3>
                  <p className="mt-4 text-[14px] leading-[1.7] text-[#C4C0B8]">
                    Whether you require a specific model year, armouring class, interior hide, or
                    preferred marque not pictured here, share your brief for a tailored sourcing
                    response.
                  </p>
                </div>

                <div className="mt-10 border-t border-white/12 pt-6">
                  <a
                    href={sourcingWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 bg-[#C5A059] px-5 text-[13px] font-semibold tracking-[0.03em] text-[#0A0A0B] transition-colors duration-200 hover:bg-[#D4B36E] whitespace-nowrap"
                  >
                    <span>Request via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
