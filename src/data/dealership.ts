export type VehicleCategory = 'All' | 'Luxury SUV' | 'Executive Sedan' | 'Performance';

export interface VehicleShowcase {
  id: string;
  brand: string;
  model: string;
  category: Exclude<VehicleCategory, 'All'>;
  bodyStyle: string;
  exteriorFinish: string;
  powertrain: string;
  drivetrain: string;
  seating: string;
  transmission: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  enquiryLabel: string;
}

export const DEALERSHIP_CONTACT = {
  brandName: 'Premier Auto Gallery',
  phoneLocal: '08108497267',
  phoneDisplay: '0810 849 7267',
  phoneInternational: '+234 810 849 7267',
  phoneTel: 'tel:+2348108497267',
  whatsappNumber: '2348108497267',
  whatsappBaseUrl: 'https://wa.me/2348108497267',
  country: 'Nigeria',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const trimmed = message.trim();
  if (!trimmed) {
    return DEALERSHIP_CONTACT.whatsappBaseUrl;
  }
  return `${DEALERSHIP_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(trimmed)}`;
}

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_luxury_showroom_1797668109031.jpg',
  alt: 'Obsidian black Mercedes-AMG G 63 inside an architectural dark marble showroom with warm linear ceiling illumination',
  spotlightModel: 'Mercedes-AMG G 63',
};

export const VEHICLE_SHOWCASE: VehicleShowcase[] = [
  {
    id: 'range-rover-autobiography',
    brand: 'Land Rover',
    model: 'Range Rover Autobiography',
    category: 'Luxury SUV',
    bodyStyle: 'Full-Size Luxury SUV',
    exteriorFinish: 'Santorini Black',
    powertrain: 'Twin-Turbo V8 / Inline-6 Hybrid Options',
    drivetrain: 'All-Wheel Drive',
    seating: '5 Passengers',
    transmission: '8-Speed Automatic',
    image: '/src/assets/images/car_range_rover_autobiography_1797668109407.jpg',
    imageAlt: 'Santorini black Range Rover Autobiography luxury SUV inside a minimalist slate gallery pavilion',
    summary:
      'Flagship British refinement pairing serene cabin acoustics, executive rear seating, and effortless road presence.',
    highlights: [
      'Air suspension with terrain response calibration',
      'Executive rear seating with acoustic laminated glass',
      'Available on order or confirmed live stock enquiry',
    ],
    enquiryLabel: 'Price on Enquiry',
  },
  {
    id: 'lexus-lx-600',
    brand: 'Lexus',
    model: 'LX 600',
    category: 'Luxury SUV',
    bodyStyle: 'Body-on-Frame Flagship SUV',
    exteriorFinish: 'Pearl White',
    powertrain: '3.5L Twin-Turbo V6',
    drivetrain: 'Full-Time 4WD',
    seating: '5 or 7 Passengers',
    transmission: '10-Speed Automatic',
    image: '/src/assets/images/car_lexus_lx600_1797668109672.jpg',
    imageAlt: 'Pearl white Lexus LX 600 flagship SUV photographed on polished basalt floor inside a charcoal showroom',
    summary:
      'Built for long-distance composure and commanding reliability, finished with bespoke Japanese interior craftsmanship.',
    highlights: [
      'Twin-turbo V6 engineered for high-torque cruising',
      'Multi-terrain monitor and adaptive variable suspension',
      'Confirm trim grade, model year, and customs status via WhatsApp',
    ],
    enquiryLabel: 'Price on Enquiry',
  },
  {
    id: 'mercedes-benz-s-class',
    brand: 'Mercedes-Benz',
    model: 'S-Class',
    category: 'Executive Sedan',
    bodyStyle: 'Flagship Saloon',
    exteriorFinish: 'Obsidian Black',
    powertrain: 'Inline-6 Mild Hybrid / V8 Options',
    drivetrain: '4MATIC All-Wheel Drive',
    seating: '5 Passengers',
    transmission: '9G-TRONIC Automatic',
    image: '/src/assets/images/car_mercedes_sclass_1797668109865.jpg',
    imageAlt: 'Obsidian black Mercedes-Benz S-Class flagship sedan inside a warm charcoal architectural studio',
    summary:
      'The benchmark executive saloon combining whisper-quiet highway travel with rear-cabin comfort tailored for principals.',
    highlights: [
      'AirMATIC suspension with active damping',
      'Panoramic roof and rear executive lounge package options',
      'Enquire directly for currently available model years and specs',
    ],
    enquiryLabel: 'Price on Enquiry',
  },
  {
    id: 'porsche-cayenne-coupe',
    brand: 'Porsche',
    model: 'Cayenne Coupe',
    category: 'Performance',
    bodyStyle: 'Performance Coupe SUV',
    exteriorFinish: 'Chalk Grey Metallic',
    powertrain: 'Turbocharged V6 / V8 Options',
    drivetrain: 'Active All-Wheel Drive',
    seating: '4 or 5 Passengers',
    transmission: '8-Speed Tiptronic S',
    image: '/src/assets/images/car_porsche_cayenne_1797668110865.jpg',
    imageAlt: 'Metallic grey Porsche Cayenne Coupe SUV in a minimalist concrete architectural studio',
    summary:
      'Sports-car chassis precision paired with a fastback silhouette and everyday grand-touring usability.',
    highlights: [
      'Driver-focused cockpit with selectable Sport Chrono modes',
      'Sculpted fastback roofline with wider rear track',
      'Available through direct showroom enquiry and custom sourcing',
    ],
    enquiryLabel: 'Price on Enquiry',
  },
  {
    id: 'toyota-land-cruiser-300',
    brand: 'Toyota',
    model: 'Land Cruiser 300',
    category: 'Luxury SUV',
    bodyStyle: 'Executive Off-Road SUV',
    exteriorFinish: 'Attitude Black Metallic',
    powertrain: '3.5L Twin-Turbo V6 / Diesel Options',
    drivetrain: 'Full-Time 4WD',
    seating: '7 Passengers',
    transmission: '10-Speed Automatic',
    image: '/src/assets/images/car_land_cruiser_300_1797668111226.jpg',
    imageAlt: 'Jet black Toyota Land Cruiser 300 executive SUV parked in a twilight travertine architectural courtyard',
    summary:
      'Globally trusted durability elevated with executive cabin insulation, modern driver assistance, and effortless presence.',
    highlights: [
      'Reinforced TNGA-F ladder frame for urban and rugged roads',
      'Dual-zone rear climate and generous three-row capacity',
      'Verify exact trim specification and delivery timeline directly',
    ],
    enquiryLabel: 'Price on Enquiry',
  },
];

export interface ServicePillar {
  index: string;
  title: string;
  description: string;
  detail: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    index: '01',
    title: 'Direct Vehicle Sourcing',
    description:
      'Share your preferred marque, model year, trim, exterior colour, and target budget. We locate clean, well-specified options matched to your brief.',
    detail: 'Foreign-used, brand-new, and clean local-used requests',
  },
  {
    index: '02',
    title: 'Transparent Documentation Check',
    description:
      'Every purchase should proceed with complete clarity. Physical inspection, VIN verification, and ownership or customs documentation checks are arranged before payment.',
    detail: 'Inspect in person prior to making any commitment',
  },
  {
    index: '03',
    title: 'Private Viewing & Coordination',
    description:
      'Schedule a discreet appointment directly by phone or WhatsApp to confirm live availability, walk around the vehicle, and arrange handover logistics.',
    detail: 'Direct communication on 08108497267',
  },
  {
    index: '04',
    title: 'Upgrade & Trade-In Advisory',
    description:
      'Transitioning from your current vehicle to a newer model? Request an honest discussion on trade-in valuation and sourcing your next upgrade.',
    detail: 'Tailored guidance across SUVs and executive sedans',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Send Your Brief',
    description:
      'Message us on WhatsApp or submit the enquiry form with the vehicle model, year preference, and budget range.',
  },
  {
    step: '02',
    title: 'Confirm Live Options',
    description:
      'Receive direct confirmation on current availability, verified photos, mileage, trim details, and transparent asking price.',
  },
  {
    step: '03',
    title: 'Inspect & Finalise',
    description:
      'View the vehicle in person, review paperwork thoroughly, and complete your handover with total peace of mind.',
  },
];

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  'All',
  'Luxury SUV',
  'Executive Sedan',
  'Performance',
];
