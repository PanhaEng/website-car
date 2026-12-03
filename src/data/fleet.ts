export type VehicleCategory = 'All' | 'Sedan' | 'SUV' | 'Sports' | 'Luxury' | 'Electric';

export type PageId = 'home' | 'fleet' | 'about' | 'contact';

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  category: Exclude<VehicleCategory, 'All'>;
  pricePerDay: number;
  rating: number;
  seats: number;
  fuel: string;
  transmission: string;
  image: string;
  year: number;
  horsepower: string;
  zeroToSixty: string;
  topSpeed: string;
  drivetrain: string;
  tagline: string;
  description: string;
  highlights: string[];
  locations: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  vehicleDriven: string;
}

export interface Showroom {
  city: string;
  address: string;
  hours: string;
  phone: string;
  airportCode: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_hypercar_obsidian_1796128215364.jpg';
export const ABOUT_IMAGE = '/src/assets/images/car_mercedes_sclass_1796128219485.jpg';

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  'All',
  'Sedan',
  'SUV',
  'Sports',
  'Luxury',
  'Electric',
];

export const POPULAR_LOCATIONS: string[] = [
  'Beverly Hills, CA',
  'Los Angeles Intl Airport (LAX)',
  'Miami Beach, FL',
  'Miami Executive Airport (OPF)',
  'Monaco Harbour',
  'Dubai Downtown',
];

export const FLEET_VEHICLES: Vehicle[] = [
  {
    id: 'mercedes-s-class',
    brand: 'Mercedes-Benz',
    model: 'S-Class',
    category: 'Sedan',
    pricePerDay: 250,
    rating: 4.9,
    seats: 5,
    fuel: 'Hybrid',
    transmission: 'Auto',
    image: '/src/assets/images/car_mercedes_sclass_1796128219485.jpg',
    year: 2026,
    horsepower: '496 hp',
    zeroToSixty: '4.4 s',
    topSpeed: '155 mph',
    drivetrain: '4MATIC AWD',
    tagline: 'Executive composure with whisper-quiet hybrid refinement.',
    description:
      'Engineered for effortless intercity arrivals and diplomatic comfort. Features Burmester 4D surround acoustics, active rear-axle steering, and executive reclining lounge seating.',
    highlights: [
      'Burmester 4D Surround Sound',
      'Executive Rear Lounge Package',
      'Active Air Balance & Massage Seats',
      '4MATIC All-Wheel Confidence',
    ],
    locations: ['Beverly Hills, CA', 'Los Angeles Intl Airport (LAX)', 'Miami Beach, FL', 'Dubai Downtown'],
  },
  {
    id: 'rimac-nevera',
    brand: 'Rimac',
    model: 'Nevera',
    category: 'Sports',
    pricePerDay: 1450,
    rating: 5.0,
    seats: 2,
    fuel: 'Electric',
    transmission: 'Auto',
    image: '/src/assets/images/hero_hypercar_obsidian_1796128215364.jpg',
    year: 2026,
    horsepower: '1,914 hp',
    zeroToSixty: '1.74 s',
    topSpeed: '258 mph',
    drivetrain: 'Quad-Motor AWD',
    tagline: 'Carbon-monocoque hypercar velocity with bespoke telemetry.',
    description:
      'The pinnacle of our exotic vault. Four independent permanent-magnet motors deliver instantaneous torque vectoring inside a hand-finished carbon and Alcantara cockpit.',
    highlights: [
      'Full Carbon-Fiber Monocoque Chassis',
      'All-Wheel Torque Vectoring 2',
      'Active Aerodynamic Diffuser & Wing',
      'Private Track Orientation Included',
    ],
    locations: ['Beverly Hills, CA', 'Miami Beach, FL', 'Monaco Harbour', 'Dubai Downtown'],
  },
  {
    id: 'range-rover-autobiography',
    brand: 'Range Rover',
    model: 'Autobiography',
    category: 'SUV',
    pricePerDay: 320,
    rating: 4.8,
    seats: 5,
    fuel: 'Diesel',
    transmission: 'Auto',
    image: '/src/assets/images/car_range_rover_suv_1796128217858.jpg',
    year: 2026,
    horsepower: '523 hp',
    zeroToSixty: '4.4 s',
    topSpeed: '155 mph',
    drivetrain: 'All-Wheel Drive',
    tagline: 'Commanding presence tailored for coastal estates and alpine retreats.',
    description:
      'Finished in deep metallic bronze over semi-aniline leather, the Autobiography pairs effortless long-wheelbase cabin tranquility with genuine all-terrain composure.',
    highlights: [
      'Meridian Signature 35-Speaker Audio',
      'Active Noise Cancellation Cabin',
      'Electronic Air Suspension',
      'Deployable Rear Club Table',
    ],
    locations: ['Beverly Hills, CA', 'Los Angeles Intl Airport (LAX)', 'Miami Beach, FL', 'Monaco Harbour'],
  },
  {
    id: 'rolls-royce-ghost',
    brand: 'Rolls-Royce',
    model: 'Ghost',
    category: 'Luxury',
    pricePerDay: 1200,
    rating: 5.0,
    seats: 4,
    fuel: 'Petrol',
    transmission: 'Auto',
    image: '/src/assets/images/car_rolls_royce_ghost_1796128219828.jpg',
    year: 2026,
    horsepower: '563 hp',
    zeroToSixty: '4.6 s',
    topSpeed: '155 mph',
    drivetrain: 'Twin-Turbo V12 AWD',
    tagline: 'Hand-built serenity with a starlight headliner and effortless V12 poise.',
    description:
      'Finished in two-tone English White over Obsidian Black. Planar Suspension reads the road ahead, isolating occupants from every imperfection for red-carpet or executive arrivals.',
    highlights: [
      '6.75L Twin-Turbocharged V12',
      'Bespoke Starlight Headliner',
      'Power-Assisted Coach Doors',
      'Chauffeur Option Available',
    ],
    locations: ['Beverly Hills, CA', 'Miami Beach, FL', 'Monaco Harbour', 'Dubai Downtown'],
  },
  {
    id: 'tesla-model-s-plaid',
    brand: 'Tesla',
    model: 'Model S Plaid',
    category: 'Electric',
    pricePerDay: 280,
    rating: 4.9,
    seats: 5,
    fuel: 'Electric',
    transmission: 'Auto',
    image: '/src/assets/images/car_tesla_plaid_1796128219532.jpg',
    year: 2026,
    horsepower: '1,020 hp',
    zeroToSixty: '1.99 s',
    topSpeed: '200 mph',
    drivetrain: 'Tri-Motor AWD',
    tagline: 'Silent tri-motor acceleration with 359 miles of grand-touring range.',
    description:
      'Minimalist electric performance built for sweeping mountain highways and seamless city commutes. Delivered at 95% charge with complimentary Supercharger access throughout your trip.',
    highlights: [
      '1,020 hp Tri-Motor Powertrain',
      'Complimentary Supercharging Included',
      'Panoramic All-Glass Roof',
      '22-Speaker Studio Audio System',
    ],
    locations: ['Beverly Hills, CA', 'Los Angeles Intl Airport (LAX)', 'Miami Beach, FL', 'Miami Executive Airport (OPF)'],
  },
  {
    id: 'porsche-cayenne-turbo',
    brand: 'Porsche',
    model: 'Cayenne Turbo',
    category: 'SUV',
    pricePerDay: 380,
    rating: 4.9,
    seats: 5,
    fuel: 'Petrol',
    transmission: 'Auto',
    image: '/src/assets/images/car_porsche_cayenne_1796128220975.jpg',
    year: 2026,
    horsepower: '650 hp',
    zeroToSixty: '3.1 s',
    topSpeed: '189 mph',
    drivetrain: 'PTM All-Wheel Drive',
    tagline: 'Sports-car precision sculpted into a five-passenger grand tourer.',
    description:
      'Dressed in deep gloss obsidian with Sport Chrono calibration and ceramic composite brakes. Built for drivers who want uncompromised cornering balance alongside generous luggage space.',
    highlights: [
      '4.0L Twin-Turbo V8 Engine',
      'Sport Chrono & Active Roll Stabilization',
      'Adaptive Matrix LED Lighting',
      'Carbon-Ceramic Braking System',
    ],
    locations: ['Beverly Hills, CA', 'Los Angeles Intl Airport (LAX)', 'Monaco Harbour', 'Dubai Downtown'],
  },
];

export const HERO_METRICS = [
  { value: '200+', label: 'Premium Vehicles' },
  { value: '15K+', label: 'Happy Clients' },
  { value: '10+', label: 'Years of Excellence' },
];

export const SERVICE_STANDARDS = [
  {
    index: '01',
    title: 'White-Glove Airport & Doorstep Delivery',
    description:
      'Your vehicle awaits directly at private aviation FBO terminals, hotel porte-cochères, or residential estates within 45 minutes of touchdown.',
  },
  {
    index: '02',
    title: '36-Point Pre-Drive Inspection',
    description:
      'Every car in our fleet is kept under 12,000 miles and undergoes factory-certified mechanical calibration and concierge detailing before each handover.',
  },
  {
    index: '03',
    title: 'Dedicated 24/7 Private Concierge',
    description:
      'One direct line connects you to our dispatch specialists for itinerary changes, mid-trip vehicle swaps, or licensed executive chauffeur pairing.',
  },
  {
    index: '04',
    title: 'Transparent Daily Rates & Full Protection',
    description:
      'Clear daily pricing with zero hidden terminal surcharges, flexible cancellation up to 24 hours prior, and tailored zero-deductible coverage.',
  },
];

export const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'We moved from two separate executive car services to Unique Plus for our Los Angeles summit. Every Rolls-Royce and S-Class arrived 15 minutes early on the tarmac, saving our leadership team over 4 hours across three days.',
    name: 'Elena Rostova',
    role: 'Managing Partner',
    organization: 'Vanguard Meridian Capital',
    vehicleDriven: 'Rolls-Royce Ghost',
  },
  {
    id: 't2',
    quote:
      'Renting a high-spec Porsche Cayenne Turbo for a week along the Pacific Coast usually involves tedious paperwork. Unique Plus handed over the keys at our hotel in under three minutes, spotlessly detailed.',
    name: 'Marcus Sterling',
    role: 'Principal Architect',
    organization: 'Sterling & Hale Studio',
    vehicleDriven: 'Porsche Cayenne Turbo',
  },
  {
    id: 't3',
    quote:
      'Requested a Rimac Nevera for a private collector weekend in Monaco with 36 hours notice. Their concierge arranged orientation, insurance verification, and harbour delivery without a single hiccup.',
    name: 'Julian Vance',
    role: 'Founder',
    organization: 'Aurelia Horology Group',
    vehicleDriven: 'Rimac Nevera',
  },
];

export const SHOWROOMS: Showroom[] = [
  {
    city: 'Beverly Hills',
    address: '442 N Rodeo Drive, Suite 210, Beverly Hills, CA 90210',
    hours: 'Daily, 07:00 – 22:00 PST',
    phone: '+1 (310) 555-0194',
    airportCode: 'LAX / VNY Tarmac',
  },
  {
    city: 'Miami Beach',
    address: '1205 Collins Avenue, Miami Beach, FL 33139',
    hours: 'Daily, 07:00 – 22:00 EST',
    phone: '+1 (305) 555-0148',
    airportCode: 'MIA / OPF Tarmac',
  },
  {
    city: 'Monaco',
    address: '14 Avenue de Monte-Carlo, 98000 Monaco',
    hours: 'Daily, 08:00 – 21:00 CET',
    phone: '+377 98 55 01 22',
    airportCode: 'NCE / Heliport',
  },
  {
    city: 'Dubai',
    address: 'Boulevard Plaza Tower 1, Downtown Dubai, UAE',
    hours: 'Daily, 08:00 – 23:00 GST',
    phone: '+971 4 555 0180',
    airportCode: 'DXB / DWC VIP',
  },
];
