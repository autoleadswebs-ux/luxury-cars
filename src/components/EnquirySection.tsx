import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import {
  buildWhatsAppUrl,
  DEALERSHIP_CONTACT,
  VEHICLE_SHOWCASE,
} from '../data/dealership';

interface FormErrors {
  fullName?: string;
  phone?: string;
  vehicleInterest?: string;
}

export function EnquirySection() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleInterest, setVehicleInterest] = useState('Mercedes-AMG G 63');
  const [condition, setCondition] = useState('Foreign Used');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(DEALERSHIP_CONTACT.phoneLocal);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      setCopiedMsg(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanVehicle = vehicleInterest.trim();

    if (cleanName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = cleanPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    if (!cleanVehicle) {
      nextErrors.vehicleInterest = 'Please select or enter a vehicle model.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const lines = [
      `Hello, my name is ${cleanName}.`,
      `I would like to enquire about: ${cleanVehicle} (${condition}).`,
      `My contact number: ${cleanPhone}.`,
    ];

    if (notes.trim()) {
      lines.push(`Additional preferences: ${notes.trim()}`);
    }

    lines.push('Please confirm current availability, verified details, and asking price.');
    setSubmittedMessage(lines.join('\n'));
  };

  const directWhatsappUrl = buildWhatsAppUrl(
    'Hello, I would like to schedule a private viewing and confirm currently available vehicles.'
  );

  return (
    <section id="contact" className="bg-[#F7F6F3] py-20 text-[#111113] sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Verified direct contact */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#8C6B28]">
                Direct Contact
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.01em] text-[#0A0A0B] text-balance">
                Enquire for Live Stock and Pricing
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-[#59554E]">
                Speak directly by phone or WhatsApp to confirm currently available vehicles, request
                recent photos and inspection records, or arrange a private viewing.
              </p>

              <div className="mt-10 divide-y divide-[#DFDCD5] border-y border-[#DFDCD5]">
                <div className="py-5">
                  <p className="text-[12px] tracking-[0.06em] text-[#6E6A63]">Direct Phone</p>
                  <div className="mt-1.5 flex items-center justify-between gap-4">
                    <a
                      href={DEALERSHIP_CONTACT.phoneTel}
                      className="font-display text-3xl font-medium text-[#0A0A0B] tabular-nums transition-colors hover:text-[#8C6B28]"
                    >
                      {DEALERSHIP_CONTACT.phoneLocal}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex h-9 items-center gap-1.5 border border-[#D4D0C8] bg-[#FFFFFF] px-3 text-[12px] font-medium text-[#111113] transition-colors hover:border-[#0A0A0B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6B28]"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#8C6B28]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="py-5">
                  <p className="text-[12px] tracking-[0.06em] text-[#6E6A63]">
                    International / WhatsApp
                  </p>
                  <p className="mt-1.5 text-[16px] font-medium text-[#111113] tabular-nums">
                    {DEALERSHIP_CONTACT.phoneInternational}
                  </p>
                </div>

                <div className="py-5">
                  <p className="text-[12px] tracking-[0.06em] text-[#6E6A63]">Service Area</p>
                  <p className="mt-1.5 text-[15px] text-[#111113]">
                    {DEALERSHIP_CONTACT.country} · Private viewings confirmed by appointment
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 bg-[#0A0A0B] px-6 text-[13px] font-semibold tracking-[0.04em] text-[#F4F3EF] transition-colors hover:bg-[#232327] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={DEALERSHIP_CONTACT.phoneTel}
                className="inline-flex h-12 items-center justify-center gap-2 border border-[#0A0A0B] px-6 text-[13px] font-medium tracking-[0.04em] text-[#0A0A0B] transition-colors hover:bg-[#0A0A0B] hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Right column: Validated vehicle request builder */}
          <div className="border border-[#DFDCD5] bg-[#FFFFFF] p-6 sm:p-10 lg:col-span-7">
            <h3 className="font-display text-[28px] font-medium leading-tight text-[#0A0A0B]">
              Prepare a Vehicle Enquiry
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#59554E]">
              Complete your brief below to generate a structured WhatsApp enquiry ready to send
              directly to {DEALERSHIP_CONTACT.phoneInternational}.
            </p>

            {submittedMessage ? (
              <div className="mt-8 border border-[#C5A059]/60 bg-[#FAF8F3] p-6">
                <p className="text-[12px] font-semibold tracking-[0.1em] text-[#8C6B28]">
                  Enquiry Ready
                </p>
                <p className="mt-2 text-[14px] text-[#3F3C37]">
                  Your message has been prepared. Open WhatsApp to send it directly, or copy it
                  below.
                </p>
                <pre className="mt-4 whitespace-pre-wrap border border-[#E5E2DC] bg-[#FFFFFF] p-4 font-sans text-[13px] leading-[1.65] text-[#111113]">
                  {submittedMessage}
                </pre>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 bg-[#0A0A0B] px-6 text-[13px] font-semibold text-[#F4F3EF] transition-colors hover:bg-[#232327] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex h-11 items-center justify-center gap-2 border border-[#D4D0C8] bg-[#FFFFFF] px-5 text-[13px] font-medium text-[#111113] transition-colors hover:border-[#0A0A0B] whitespace-nowrap"
                  >
                    {copiedMsg ? (
                      <>
                        <Check className="h-4 w-4 text-[#8C6B28]" aria-hidden="true" />
                        <span>Message Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="h-11 px-3 text-[13px] font-medium text-[#59554E] underline underline-offset-4 transition-colors hover:text-[#0A0A0B]"
                  >
                    Edit Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-[12px] font-medium tracking-[0.04em] text-[#3F3C37]"
                    >
                      Full Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Your name"
                      className={`mt-2 h-11 w-full border bg-[#FFFFFF] px-3.5 text-[14px] text-[#111113] placeholder:text-[#8B8780] focus:border-[#0A0A0B] focus:outline-none ${
                        errors.fullName ? 'border-red-700' : 'border-[#D9D5CE]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-[12px] text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-[12px] font-medium tracking-[0.04em] text-[#3F3C37]"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g. 0803 000 0000"
                      className={`mt-2 h-11 w-full border bg-[#FFFFFF] px-3.5 text-[14px] text-[#111113] tabular-nums placeholder:text-[#8B8780] focus:border-[#0A0A0B] focus:outline-none ${
                        errors.phone ? 'border-red-700' : 'border-[#D9D5CE]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[12px] text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-vehicle"
                      className="block text-[12px] font-medium tracking-[0.04em] text-[#3F3C37]"
                    >
                      Model of Interest
                    </label>
                    <select
                      id="enquiry-vehicle"
                      value={vehicleInterest}
                      onChange={(e) => setVehicleInterest(e.target.value)}
                      className="mt-2 h-11 w-full border border-[#D9D5CE] bg-[#FFFFFF] px-3.5 text-[14px] text-[#111113] focus:border-[#0A0A0B] focus:outline-none"
                    >
                      <option value="Mercedes-AMG G 63">Mercedes-AMG G 63</option>
                      {VEHICLE_SHOWCASE.map((vehicle) => {
                        const label = `${vehicle.brand} ${vehicle.model}`;
                        return (
                          <option key={vehicle.id} value={label}>
                            {label}
                          </option>
                        );
                      })}
                      <option value="Other / Custom Vehicle Request">
                        Other / Custom Vehicle Request
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-condition"
                      className="block text-[12px] font-medium tracking-[0.04em] text-[#3F3C37]"
                    >
                      Preferred Condition
                    </label>
                    <select
                      id="enquiry-condition"
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      className="mt-2 h-11 w-full border border-[#D9D5CE] bg-[#FFFFFF] px-3.5 text-[14px] text-[#111113] focus:border-[#0A0A0B] focus:outline-none"
                    >
                      <option value="Brand New">Brand New</option>
                      <option value="Foreign Used">Foreign Used</option>
                      <option value="Registered / Local Used">Registered / Local Used</option>
                      <option value="Open to Options">Open to Options</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-[12px] font-medium tracking-[0.04em] text-[#3F3C37]"
                  >
                    Preferred Year, Colour, or Budget (Optional)
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your preferred model year, trim, exterior/interior colour, or location for viewing..."
                    className="mt-2 w-full border border-[#D9D5CE] bg-[#FFFFFF] px-3.5 py-3 text-[14px] leading-[1.6] text-[#111113] placeholder:text-[#8B8780] focus:border-[#0A0A0B] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center bg-[#0A0A0B] px-7 text-[13px] font-semibold tracking-[0.04em] text-[#F4F3EF] transition-colors duration-200 hover:bg-[#8C6B28] sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6B28] focus-visible:ring-offset-2"
                  >
                    Prepare WhatsApp Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
