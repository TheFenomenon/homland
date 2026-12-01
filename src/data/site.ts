// ==========================================================================
// HOMLAND IVY HOMES LIMITED — CENTRAL SITE CONFIGURATION
// ==========================================================================

export interface SiteConfig {
  companyName: string;
  shortName: string;
  tagline: string;
  logos: {
    lightBg: string;
    darkBg: string;
  };
  whatsappNumber: string;
  isWhatsappConfigured: boolean;
  defaultWhatsappMessage: string;
  contact: {
    phonePrimary: string;
    phoneSecondary: string;
    phoneDisplay: string;
    email: string | null;
    officeAddress: string;
  };
  formService: {
    provider: 'web3forms' | 'custom';
    endpoint: string;
    accessKey: string;
    isConfigured: boolean;
  };
  analytics: {
    ga4MeasurementId: string | null; // e.g. 'G-XXXXXXXXXX' — leave null until created
  };
  social: {
    facebook: string | null;
    instagram: string | null;
    tiktok: string | null;
  };
  seo: {
    siteUrl: string;
    defaultTitle: string;
    defaultDescription: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  companyName: 'Homland Ivy Homes Limited',
  shortName: 'Homland Ivy Homes',
  tagline: 'Find a place to call home. Invest in a place to grow.',
  logos: {
    lightBg: '/images/logo/homland_orange_transparent.png',
    darkBg: '/images/logo/homland_white_transparent.png',
  },
  whatsappNumber: '2347037299032',
  isWhatsappConfigured: true,
  defaultWhatsappMessage:
    'Hello Homland Ivy Homes, I would like to learn more about your available properties in Abuja and Makurdi.',
  contact: {
    phonePrimary: '+234 703 729 9032',
    phoneSecondary: '+234 803 314 6083',
    phoneDisplay: '+234 703 729 9032 / +234 803 314 6083',
    email: null, // [Awaiting official company email address from CEO]
    officeAddress: 'Plot 1019 Gimbiya Street, Garki, FCT Abuja, Nigeria'
  },
  formService: {
    provider: 'web3forms',
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '2b4d82c6-c3a6-480b-bef0-79daed9d197c',
    isConfigured: true
  },
  analytics: {
    ga4MeasurementId: null
  },
  social: {
    facebook: null,
    instagram: null,
    tiktok: null
  },
  seo: {
    siteUrl: 'https://homlandivyhomes.com',
    defaultTitle: 'Homland Ivy Homes Limited | Real Estate in Abuja & Makurdi, Nigeria',
    defaultDescription:
      'Explore verified property offerings from Homland Ivy Homes Limited: Zenith Crest (Kuje, Abuja), Brook 1 Rockville Estate (Dawaki, Abuja), and Ivy City Estate (Makurdi, Benue State).'
  }
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || SITE_CONFIG.defaultWhatsappMessage;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodedMessage}`;
}