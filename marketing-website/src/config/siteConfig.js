/**
 * Central configuration for the SpotLoc Official Product Landing Website.
 * Uses genuine SpotLoc Android screenshots uploaded by the product owner.
 */
export const SITE_CONFIG = {
  brand: {
    name: 'SpotLoc',
    tagline: 'Discover. Save. Explore.',
    supportingMessage:
      'Turn Instagram Reels into real-world places worth visiting. Capture clues, verify locations with AI assistance, and build your private discovery map.',
    logoPath: '/spotloc-logo.png',
    appIconPath: '/spotloc-app-icon.png',
    faviconPath: '/favicon.png',
    copyrightYear: 2026,
    editionLabel: 'Early Access • Manual Launch Edition',
  },

  urls: {
    canonicalBase: 'https://spotloc.app',
    openAppUrl: null,
    playStoreUrl: null,
    supportEmail: null,
    social: {
      instagram: null,
      linkedin: null,
    },
  },

  contact: {
    formDeliveryConfigured: false,
  },

  // 9 Real Android App Screenshots for the 3D Horizontal Showcase & Features
  appScreenshots: [
    {
      id: 'floating-pin',
      name: 'Floating Pin',
      category: 'Android Assistant',
      badge: 'Live in Early Access',
      title: 'SpotLoc Pin right inside Instagram Reels',
      description:
        'A compact, edge-snapping SpotLoc bubble stays accessible while you watch Reels — ready whenever a café, shop, or hidden spot catches your eye.',
      src: '/screenshots/01-floating-pin.png',
    },
    {
      id: 'assistant-panel',
      name: 'Quick Assistant',
      category: 'Manual Entry',
      badge: 'Live in Early Access',
      title: 'One-tap SpotLoc Assistant over any Reel',
      description:
        'Tap the floating bubble to jump directly to Manual Entry, paste a copied Reel link, or open the Creator Location Guide without losing your place.',
      src: '/screenshots/02-assistant-panel.png',
    },
    {
      id: 'instagram-share',
      name: 'Share to SpotLoc',
      category: 'Next Version Preview',
      badge: 'Next Version',
      title: 'Share directly from Instagram',
      description:
        'Coming in the next version: tap Share inside Instagram Reels and pick "Save to SpotLoc" directly from the native Android share sheet.',
      src: '/screenshots/03-instagram-share.png',
    },
    {
      id: 'extract-reel',
      name: 'Extract Reel',
      category: 'Next Version Preview',
      badge: 'Next Version',
      title: 'Reels → SpotLoc Extraction & Queue',
      description:
        'Upcoming automatic Reel extraction with an instant processing queue — alongside direct one-tap access to Manual Entry.',
      src: '/screenshots/04-extract-reel.png',
    },
    {
      id: 'location-card',
      name: 'Location Review',
      category: 'AI-Assisted Review',
      badge: 'Live in Early Access',
      title: 'Review coordinates & details before saving',
      description:
        'Inspect the matched business name, category, full address, coordinates, and original Reel link — edit any field or confirm with Save Location.',
      src: '/screenshots/05-location-card.png',
    },
    {
      id: 'interactive-map',
      name: 'Interactive Map',
      category: 'Map Exploration',
      badge: 'Live in Early Access',
      title: 'Explore all your saved places on one map',
      description:
        'Filter by category, check distance at a glance, tap vibrant SpotLoc map pins, and open instant place preview cards over OpenStreetMap.',
      src: '/screenshots/06-interactive-map.png',
    },
    {
      id: 'saved-places',
      name: 'Saved Places',
      category: 'Private Collection',
      badge: 'Live in Early Access',
      title: 'Your private, searchable place collection',
      description:
        'Search saved cafés, restaurants, and bistros, view confirmation status, check distance, and jump straight to the map pin in one tap.',
      src: '/screenshots/07-saved-places.png',
    },
    {
      id: 'nearby-alerts',
      name: 'Nearby Alerts',
      category: 'Proximity Discovery',
      badge: 'Live in Early Access',
      title: 'Get notified when near your saved places',
      description:
        'Set an optional alert distance radius from 100 m to 10 km and scan nearby saved SpotLoc places whenever you are out exploring.',
      src: '/screenshots/08-nearby-alerts.png',
    },
    {
      id: 'profile',
      name: 'Explorer Profile',
      category: 'Account & Controls',
      badge: 'Live in Early Access',
      title: 'Track locations, credits & Floating Assistant',
      description:
        'Manage Saved Locations, My Map, Floating Assistant toggle, Settings, and your active plan allowance from one clean dashboard.',
      src: '/screenshots/09-profile.png',
    },
  ],

  pricingPlans: [
    {
      code: 'free',
      name: 'FREE',
      price: '₹0',
      period: 'Early Access',
      creditsLabel: '20 free Reel credits',
      status: 'ACTIVE',
      isAvailable: true,
      ctaLabel: 'Start Free',
      features: [
        '20 free Reel credits',
        'Manual Entry & Floating Assistant',
        'AI-assisted location review',
        'Interactive map & private Saved Places',
        'Optional Nearby Alerts scanner',
      ],
    },
    {
      code: 'starter',
      name: 'STARTER',
      price: '₹99',
      period: 'Proposed Tier',
      creditsLabel: '100 proposed credits',
      status: 'COMING SOON',
      isAvailable: false,
      ctaLabel: 'Coming Soon — Notify Me',
      features: [
        '100 proposed credits',
        'Built for regular explorers',
        'Informational preview — no billing active',
      ],
    },
    {
      code: 'pro',
      name: 'PRO',
      price: '₹199',
      period: 'Proposed Tier',
      creditsLabel: '250 proposed credits',
      status: 'COMING SOON',
      isAvailable: false,
      ctaLabel: 'Coming Soon — Notify Me',
      features: [
        '250 proposed credits',
        'Built for frequent food & travel explorers',
        'Informational preview — no billing active',
      ],
    },
    {
      code: 'premium',
      name: 'PREMIUM',
      price: '₹499',
      period: 'Proposed Tier',
      creditsLabel: '500 proposed credits',
      status: 'COMING SOON',
      isAvailable: false,
      ctaLabel: 'Coming Soon — Notify Me',
      features: [
        '500 proposed credits',
        'Built for power users & creators',
        'Informational preview — no billing active',
      ],
    },
  ],
};
