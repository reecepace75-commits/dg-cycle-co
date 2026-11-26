export interface ServiceTier {
  id: string;
  name: string;
  price: string;
  summary: string;
  featured?: boolean;
  operations: string[];
}

export interface BikeDiscipline {
  id: string;
  label: string;
  note: string;
  defaultModelPlaceholder: string;
}

export const SHOP_INFO = {
  name: 'DG Cycle Co',
  shortName: "DG's",
  foundedYear: 2000,
  address: '110 Summer St, Orange NSW 2800',
  region: 'Central West NSW',
  mapsUrl: 'https://goo.gl/maps/S2DUwNKQtoFYnbwM8',
  phoneDisplay: '(02) 6360 4040',
  phoneHref: 'tel:0263604040',
  email: 'shop@dgcycleco.com.au',
  emailHref: 'mailto:shop@dgcycleco.com.au',
  hours: [
    { days: 'Mon - Fri', time: '9:00am - 5:00pm' },
    { days: 'Saturday', time: '9:00am - 1:00pm' },
    { days: 'Sunday', time: 'Closed' },
  ],
  socials: {
    facebook: 'https://www.facebook.com/dgcyclesorange/',
    instagram: 'https://www.instagram.com/dg_cycles/',
    googleReviews: 'https://share.google/p18stfmu7E0tK8y9Z',
  },
  googleRating: {
    score: '4.8',
    outOf: '5.0',
    countLabel: '55+ Google Reviews',
  },
};

export const REVIEW_HIGHLIGHTS = [
  {
    title: 'Advice from riders who know the local trails',
    detail:
      'Reviewers consistently highlight practical sizing, gear and bike-fit guidance from a team that rides Mount Canobolas and local Central West trails.',
  },
  {
    title: 'Dependable workshop and suspension care',
    detail:
      'Customers note reliable mechanical repairs, drivetrain servicing and specialist suspension work for road, mountain and electric bikes.',
  },
  {
    title: 'Worth the trip across Central West NSW',
    detail:
      'Friendly, unhurried service and fair pricing draw repeat riders from Orange, Bathurst and surrounding towns.',
  },
];

export const BRAND_LOGOS = Array.from({ length: 17 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: `brand-${num}`,
    src: `/images/brands/brand-${num}.webp`,
    alt: i === 0 ? 'Giro' : `Partner cycling brand ${i + 1}`,
  };
});

export const PILLARS = [
  {
    title: 'Bikes for every ride',
    description:
      'From road bikes to BMX, we put you on a frame that fits your body and the riding you actually do around Orange.',
  },
  {
    title: 'Spares, clothing and fuel',
    description:
      'Stock up on dependable spares, year-round riding kit, nutrition and hydration before you roll out.',
  },
  {
    title: 'Workshop run by riders',
    description:
      'Scott and the team ride too, so we understand repair and upgrade requests from the saddle up.',
  },
];

export const BIKE_DISCIPLINES: BikeDiscipline[] = [
  {
    id: 'road',
    label: 'Road & Gravel',
    note: 'Road bike cable replacements (included in Premium) necessitate new bar tape (*).',
    defaultModelPlaceholder: 'e.g. Road or gravel bike',
  },
  {
    id: 'mtb',
    label: 'MTB & Trail',
    note: 'Riding cross-country or downhill? Pair your service with specialist suspension servicing.',
    defaultModelPlaceholder: 'e.g. Hardtail or dual-suspension MTB',
  },
  {
    id: 'bmx',
    label: 'BMX & Everyday',
    note: 'Keep brakes, chains, tyres and bearings dialled in for daily commutes or park sessions.',
    defaultModelPlaceholder: 'e.g. BMX, commuter or kids bike',
  },
  {
    id: 'tri',
    label: 'Tri & TT',
    note: 'Triathlon and time-trial bikes generally incur additional labour charges (***).',
    defaultModelPlaceholder: 'e.g. Triathlon or TT bike',
  },
];

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: 'base',
    name: 'Base Service',
    price: '$115*',
    summary: 'Essential safety, gear and brake tune to keep your everyday bike running cleanly.',
    operations: [
      'Check rear hanger for alignment',
      'Tune gears and measure chain growth',
      'Tune brakes and check brake pad wear',
      'Check condition of and inflate tyres',
      'Check fixings for correct torque setting',
      'Lubricate chain',
      'Fit new cables if required',
      'Test ride',
    ],
  },
  {
    id: 'general',
    name: 'General Service',
    price: '$175*',
    featured: true,
    summary: 'Deep drivetrain clean and full frame, wheel and bottom bracket check for regular riders.',
    operations: [
      'Everything in the Base Service',
      'Ultrasonic clean of drivetrain',
      'Adjust and tighten bottom bracket',
      'Minor wheel true if required',
      'Check frame and fork for defects',
      'Fit new cables if required',
      'Check contact points and controls',
      'Test ride',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Service',
    price: '$260*',
    summary: 'Complete strip, ultrasonic clean, cable replacement, hub assessment and bike fit check.',
    operations: [
      'Rear hanger alignment, gear and brake tune, torque check and chain lube',
      'Ultrasonic cleaning of chain and cassette',
      'Fit new inner and outer cables*',
      'Removal of bottom bracket, inspection, replacement or refit',
      'Full hub and wheel assessment plus minor wheel true',
      'Check frame, fork, contact points and controls',
      'Check bike fit and test ride',
    ],
  },
];

export const SERVICE_FOOTNOTES = [
  '*For road bikes, new cable fitting will necessitate new bar tape.',
  '**Listed prices cover labour only; replacement components are additional.',
  '***Tri and TT bikes will generally incur additional labour charges.',
  '****If we need to clean the bike prior to servicing, an additional labour charge applies.',
];
