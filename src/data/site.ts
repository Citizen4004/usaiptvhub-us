export const SITE = {
  businessName: 'USA IPTV HUB',
  brandName: 'USA IPTV Hub',
  domain: 'usaiptvhub.us',
  url: 'https://usaiptvhub.us',
  market: 'United States',
  lang: 'en-US',
  email: 'contact@usaiptvhub.us',
  phoneDisplay: '+1 (209) 755-9199',
  whatsappDigits: '12097559199',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  logoPath: '/assets/img/logo.svg',
  ogImage: '/assets/img/hero-cinema.png',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getPlanWhatsAppUrl(
  durationLabel: string,
  planName: 'Standard' | 'Premium',
  devices: number
): string {
  const unit = devices === 1 ? 'Device' : 'Devices';
  return buildWhatsAppUrl(
    `Hello ${SITE.brandName} 👋\nI would like to subscribe to your ${durationLabel} ${planName} plan (${devices} ${unit}).`
  );
}

export function getTrialWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${SITE.brandName} 👋\nI would like to get a free trial!`
  );
}

export function getGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${SITE.brandName} 👋\nI would like to know more about your service.`
  );
}

export const SHARED_FEATURES = [
  'Instant Activation!',
  'Free update (TVs and VODs)',
  'AntiFreeze Technology',
  'TV Guide (EPG)',
  'M3U & MAG Format',
  '99% Uptime Servers',
  'Worldwide Access',
] as const;

export interface PlanCard {
  id: '1m' | '3m' | '6m' | '12m';
  duration: string;
  price: string;
  perMonth: string | null;
  badge: string;
  secondaryBadge?: string;
  featured?: boolean;
}

export interface PlanTier {
  key: 'standard' | 'premium';
  name: 'Standard' | 'Premium';
  tagline: string;
  features: string[];
  cards: PlanCard[];
  table: {
    duration: string;
    prices: [string, string, string, string, string];
  }[];
}

export const PLAN_TIERS: Record<'standard' | 'premium', PlanTier> = {
  standard: {
    key: 'standard',
    name: 'Standard',
    tagline: 'FHD & HD live channels with a broad movie and series library.',
    features: [
      '+17K Worldwide Channels',
      '+100K Movies and TV Shows',
      'FHD & HD Channels',
      ...SHARED_FEATURES,
    ],
    cards: [
      { id: '1m', duration: '1 Month', price: '$13.99', perMonth: null, badge: 'Starting from' },
      { id: '3m', duration: '3 Months', price: '$28.99', perMonth: '$9.66/mo', badge: 'SAVE 25%' },
      { id: '6m', duration: '6 Months', price: '$44.99', perMonth: '$7.50/mo', badge: 'SAVE 45%' },
      { id: '12m', duration: '12 Months', price: '$64.99', perMonth: '$5.42/mo', badge: 'SAVE 60%', secondaryBadge: 'BEST VALUE', featured: true },
    ],
    table: [
      { duration: '1 Month', prices: ['$13.99', '$24.99', '$33.99', '$41.99', '$53.99'] },
      { duration: '3 Months', prices: ['$28.99', '$48.99', '$63.99', '$78.99', '$96.99'] },
      { duration: '6 Months', prices: ['$44.99', '$74.99', '$94.99', '$119.99', '$134.99'] },
      { duration: '12 Months', prices: ['$64.99', '$94.99', '$124.99', '$159.99', '$184.99'] },
    ],
  },
  premium: {
    key: 'premium',
    name: 'Premium',
    tagline: '4K, FHD & HD feeds with our largest channel and VOD catalog.',
    features: [
      '+33K Worldwide Channels',
      '+120K Movies and TV Shows',
      '4K, FHD & HD Channels',
      ...SHARED_FEATURES,
    ],
    cards: [
      { id: '1m', duration: '1 Month', price: '$16.99', perMonth: null, badge: 'Starting from' },
      { id: '3m', duration: '3 Months', price: '$34.99', perMonth: '$11.66/mo', badge: 'SAVE 25%' },
      { id: '6m', duration: '6 Months', price: '$54.99', perMonth: '$9.17/mo', badge: 'SAVE 45%' },
      { id: '12m', duration: '12 Months', price: '$79.99', perMonth: '$6.67/mo', badge: 'SAVE 60%', secondaryBadge: 'BEST VALUE', featured: true },
    ],
    table: [
      { duration: '1 Month', prices: ['$16.99', '$27.99', '$36.99', '$44.99', '$56.99'] },
      { duration: '3 Months', prices: ['$34.99', '$54.99', '$69.99', '$84.99', '$102.99'] },
      { duration: '6 Months', prices: ['$54.99', '$84.99', '$109.99', '$129.99', '$154.99'] },
      { duration: '12 Months', prices: ['$79.99', '$129.99', '$159.99', '$189.99', '$224.99'] },
    ],
  },
};

export const BLOG_CATEGORIES = {
  'iptv-basics': {
    slug: 'iptv-basics',
    name: 'IPTV Basics',
    description: 'Clear guides on evaluating IPTV providers, running free trials, checking 4K streaming requirements, and avoiding common setup pitfalls for US households.',
  },
  'playlists-m3u': {
    slug: 'playlists-m3u',
    name: 'Playlists & M3U',
    description: 'Practical explainers on public IPTV lists, M3U versus M3U8 formats, Xtream Codes credentials, XMLTV guides, and on-demand VOD playlist structure.',
  },
  'tivimate-players': {
    slug: 'tivimate-players',
    name: 'TiviMate & Players',
    description: 'Step-by-step setup, configuration, and troubleshooting guides for TiviMate, IPTV Smarters Pro, Perfect Player, VLC, and Firestick streaming devices.',
  },
} as const;
