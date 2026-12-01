// ==========================================================================
// HOMLAND IVY HOMES LIMITED — CENTRALIZED PROPERTY PORTFOLIO DATA
// ==========================================================================

export interface PropertyOption {
  label: string;
  size?: string;
  price: string;
}

export interface PropertyItem {
  slug: string;
  name: string;
  location: string;
  city: string;
  state: string;
  headlinePrice: string;
  depositSummary: string;
  shortSummary: string;
  description: string;
  isIllustrativeMedia: boolean;
  mediaNotice: string;
  specifications: {
    propertyTypes: string;
    options: PropertyOption[];
    titleDocument: string;
    paymentPlan: string;
    landmarks: string[];
    infrastructure: string[];
  };
  whatsappMessage: string;
}

export const PROPERTIES: PropertyItem[] = [
  {
    slug: 'zenith-crest',
    name: 'Zenith Crest',
    location: 'Kuje, Abuja, FCT, Nigeria',
    city: 'Abuja',
    state: 'FCT',
    headlinePrice: 'From ₦6,000,000',
    depositSummary: '250 SQM (₦6M) & 400 SQM (₦9M) Options',
    shortSummary:
      'Residential plots with Certificate of Occupancy (C of O) in Kuje, Abuja—offering 250 SQM (4 Bedroom Terrace Duplex) and 400 SQM (4 Bedroom Duplex) options.',
    description:
      'Zenith Crest is strategically situated in Kuje, Abuja, backed by a Certificate of Occupancy (C of O) title. Designed for both residential homeowners and land investors, Zenith Crest offers two clear plot configurations—250 SQM for a 4 Bedroom Terrace Duplex and 400 SQM for a 4 Bedroom Duplex—close to established Kuje landmarks.',
    isIllustrativeMedia: true,
    mediaNotice:
      'Illustrative architectural visual — Actual site development photographs will be added as supplied by Homland Ivy Homes Limited.',
    specifications: {
      propertyTypes: '4 Bedroom Terrace Duplex (250 SQM) & 4 Bedroom Duplex (400 SQM)',
      options: [
        {
          label: '4 Bedroom Terrace Duplex Plot',
          size: '250 SQM',
          price: '₦6,000,000 (₦6 Million)'
        },
        {
          label: '4 Bedroom Duplex Plot',
          size: '400 SQM',
          price: '₦9,000,000 (₦9 Million)'
        }
      ],
      titleDocument: 'Certificate of Occupancy (C of O)',
      paymentPlan: 'Contact sales team for current installment and outright payment arrangements',
      landmarks: [
        'Navy Barrack, Pegi Road, Kuje',
        'Beside Allies Charis, Kuchiyako, Kuje',
        '5 minutes drive to Union Homes'
      ],
      infrastructure: [
        'Perimeter Fence',
        'Street Lights',
        'Security Post & 24-Hour Security',
        'Shopping Centre',
        'Children Playground',
        'Paved Road Network',
        'Water Supply',
        'Power Supply'
      ]
    },
    whatsappMessage:
      'Hello Homland Ivy Homes, I am interested in Zenith Crest in Kuje, Abuja (250 SQM / 400 SQM). Please share the available plot options, payment arrangements, and inspection schedule.'
  },
  {
    slug: 'brook-1-rockville',
    name: 'Brook 1 Rockville Estate',
    location: 'Rockville Estate, Dawaki, Abuja, Nigeria',
    city: 'Abuja',
    state: 'FCT',
    headlinePrice: '₦200,000,000',
    depositSummary: '50% Initial Deposit | 3 Months Plan (2%)',
    shortSummary:
      '4 Bedroom Semi-finished Terrace + BQ in Dawaki, Abuja, featuring 24/7 power infrastructure, MTN Fiber connectivity, and a 50% initial deposit structure.',
    description:
      'Brook 1 Rockville Estate delivers contemporary residential living in Dawaki, Abuja—just a 3-minute drive from the expressway. Featuring spacious 4 Bedroom Semi-finished Terraces with BQ, the estate is equipped with modern security, dedicated transformer power infrastructure, and high-speed MTN Fiber connectivity.',
    isIllustrativeMedia: true,
    mediaNotice:
      'Illustrative architectural visual — Actual on-site photographs will be added as supplied by Homland Ivy Homes Limited.',
    specifications: {
      propertyTypes: '4 Bedroom Semi-finished Terrace + BQ',
      options: [
        {
          label: '4 Bedroom Semi-finished Terrace + BQ',
          price: '₦200,000,000 (₦200M)'
        }
      ],
      titleDocument: 'Available upon enquiry (Verify documentation with sales desk)',
      paymentPlan: '50% Initial Deposit | 3 Months Payment Plan (2%)',
      landmarks: [
        '3 minutes drive from the Expressway (Dawaki Corridor, Abuja)'
      ],
      infrastructure: [
        'Estate-Powered Transformer',
        '24/7 Power Supply',
        'MTN Fiber Link Connectivity',
        'Modern Security & Surveillance',
        'Estate Gate House',
        'Proper Drainage System'
      ]
    },
    whatsappMessage:
      'Hello Homland Ivy Homes, I am interested in Brook 1 Rockville Estate (4 Bedroom Semi-finished Terrace + BQ) in Dawaki, Abuja. Please share full details on the 50% deposit plan and inspection availability.'
  },
  {
    slug: 'ivy-city',
    name: 'Ivy City Estate',
    location: 'Mbaadigan Apir, Makurdi, Benue State, Nigeria',
    city: 'Makurdi',
    state: 'Benue State',
    headlinePrice: '₦4,800,000',
    depositSummary: '₦1,400,000 Initial Deposit',
    shortSummary:
      'Accessible land ownership in Mbaadigan Apir, Makurdi, Benue State, priced at ₦4.8M with an initial deposit of ₦1,400,000.',
    description:
      'Ivy City Estate is situated in Mbaadigan Apir, Makurdi, Benue State, offering an accessible entry point for prospective homeowners and land investors. With a total price of ₦4,800,000 and an initial deposit of ₦1,400,000, buyers can secure their stake in a growing Makurdi residential corridor.',
    isIllustrativeMedia: true,
    mediaNotice:
      'Illustrative architectural visual — Actual on-site photographs will be added as supplied by Homland Ivy Homes Limited.',
    specifications: {
      propertyTypes: 'Residential Land Plots (Plot size details available upon enquiry)',
      options: [
        {
          label: 'Residential Land Allocation',
          price: '₦4,800,000 (₦4.8M) — Initial Deposit: ₦1,400,000'
        }
      ],
      titleDocument: 'Available upon enquiry (Verify documentation with sales desk)',
      paymentPlan: '₦1,400,000 Initial Deposit (Balance payment terms available on enquiry)',
      landmarks: [
        'Mbaadigan Apir Corridor, Makurdi, Benue State'
      ],
      infrastructure: [
        'Full estate infrastructure schedule available from our sales desk'
      ]
    },
    whatsappMessage:
      'Hello Homland Ivy Homes, I am interested in Ivy City Estate in Mbaadigan Apir, Makurdi, Benue State (₦4.8M / ₦1.4M initial deposit). Please share the plot size, payment balance plan, and inspection details.'
  }
];

export function getPropertyBySlug(slug: string): PropertyItem | undefined {
  return PROPERTIES.find((property) => property.slug === slug);
}