/**
 * Structured factual product content and clearly labelled sample editorial drafts
 * for the SpotLoc Official Product Website.
 */

export const CORE_FEATURES = [
  {
    id: 'reel-to-location',
    title: 'Reel-to-Location Discovery',
    shortDesc: 'Turn places you spot in Instagram Reels into structured locations you can actually visit.',
    fullDesc:
      'Instead of losing great cafés, restaurants, shops, and hidden spots inside endless saved Reels, SpotLoc helps you capture the location details you know and turn them into clear, searchable places.',
    iconName: 'Film',
    highlight: 'Core Workflow',
  },
  {
    id: 'flexible-manual-entry',
    title: 'Flexible Manual Entry',
    shortDesc: 'Enter only the details you know — no rigid forms or required guesswork.',
    fullDesc:
      'Add a business name, branch, Reel caption, street, locality, city, state, PIN code, Google Maps link, or nearby landmarks. You never have to fill every field — just share enough clues to help identify the place.',
    iconName: 'Edit3',
    highlight: 'Early Access Active',
  },
  {
    id: 'ai-assisted-analysis',
    title: 'AI-Assisted Location Intelligence',
    shortDesc: 'Organize messy Reel notes into structured place suggestions that you review.',
    fullDesc:
      'SpotLoc uses AI-assisted analysis to extract and normalize business names, categories, branches, and address clues from your input, while clearly separating your original entries from AI suggestions for your review.',
    iconName: 'Sparkles',
    highlight: 'User-Reviewed',
  },
  {
    id: 'map-geocoding',
    title: 'Map Preview & Coordinates',
    shortDesc: 'Explore discovered places on interactive OpenStreetMap views before and after saving.',
    fullDesc:
      'Inspect matched coordinates on an interactive map, verify the neighborhood, and open navigation when you are ready to visit. Map matches are shown as helpful references rather than guaranteed business verifications.',
    iconName: 'Map',
    highlight: 'OpenStreetMap',
  },
  {
    id: 'private-saved-places',
    title: 'Private Saved Places',
    shortDesc: 'Build your own personal collection of places to visit — private to your account.',
    fullDesc:
      'Organize confirmed places by category, search by city or neighborhood, edit notes anytime, and keep your entire wishlist private to your SpotLoc account.',
    iconName: 'Bookmark',
    highlight: 'Private by Default',
  },
  {
    id: 'floating-pin',
    title: 'Android Floating SpotLoc Pin',
    shortDesc: 'Optional quick-access location bubble when browsing Reels on Android.',
    fullDesc:
      'Enable the optional Floating Pin with Android overlay permission to keep a compact, edge-snapping SpotLoc shortcut handy while watching Reels — tap to jump straight into Manual Entry, and hide or close it anytime.',
    iconName: 'Compass',
    highlight: 'Android Assistant',
  },
  {
    id: 'nearby-alerts',
    title: 'Optional Nearby Alerts',
    shortDesc: 'Check which of your saved places are close by using a radius you choose.',
    fullDesc:
      'Pick a distance radius from 100 m to 10 km and scan your saved collection whenever you want to see which cafés, shops, or restaurants from Reels are right around the corner.',
    iconName: 'Bell',
    highlight: 'User-Controlled',
  },
  {
    id: 'creator-guidance',
    title: 'Built-in Creator Guidance',
    shortDesc: 'Clear location-sharing tips so creators and local shops are easier to discover.',
    fullDesc:
      'SpotLoc includes practical caption examples and a simple checklist helping creators and business owners share exact shop names, branches, cities, PIN codes, and landmarks.',
    iconName: 'Award',
    highlight: 'For Creators',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Discover a Reel',
    subtitle: 'Spot a place worth visiting',
    description:
      'Watch an Instagram Reel featuring an interesting café, restaurant, boutique, or local destination you want to visit later.',
    screenId: 'home',
  },
  {
    number: '02',
    title: 'Add the Details You Know',
    subtitle: 'Flexible Manual Entry',
    description:
      'Open SpotLoc (or tap the optional Android Floating Pin) and enter whatever clues you saw — business name, caption text, area, city, PIN code, or landmark.',
    screenId: 'manual-entry',
  },
  {
    number: '03',
    title: 'Review AI-Assisted Match',
    subtitle: 'You stay in complete control',
    description:
      'SpotLoc structures your notes, suggests categories and map coordinates, and lets you inspect or edit every detail before anything is saved.',
    screenId: 'location-analysis',
  },
  {
    number: '04',
    title: 'Save & Explore on Your Map',
    subtitle: 'Private collection, ready when you are',
    description:
      'Confirm to save the place privately to your account, browse all your discoveries on your personal map, and navigate there whenever you are nearby.',
    screenId: 'saved-places',
  },
];

export const CREATOR_TIPS = [
  {
    number: '01',
    title: 'Mention the exact business or shop name',
    description:
      'Avoid vague references like "this hidden café" or "my favorite spot". State the exact public business name clearly in speech, on-screen text, or the caption.',
    example: 'ABC Coffee House',
  },
  {
    number: '02',
    title: 'Include the branch name for multi-location brands',
    description:
      'Popular cafés, restaurants, and retail stores often have multiple outlets in the same city. Naming the branch prevents viewers from visiting the wrong side of town.',
    example: 'T. Nagar Branch',
  },
  {
    number: '03',
    title: 'Share locality, city, state, and PIN code',
    description:
      'Adding the neighborhood, city, state, and 6-digit PIN code helps viewers and map services pinpoint the exact area quickly and unambiguously.',
    example: 'T. Nagar, Chennai, Tamil Nadu, 600017',
  },
  {
    number: '04',
    title: 'Mention a nearby landmark or main street',
    description:
      'A recognizable landmark, junction, or bazaar nearby makes it much easier for visitors to find small shops, street food stalls, and tucked-away cafés.',
    example: 'Near Pondy Bazaar, T. Nagar, Chennai',
  },
  {
    number: '05',
    title: 'Show the storefront or signboard clearly',
    description:
      'A brief 1–2 second shot of the entrance, signboard, or street corner gives viewers instant visual confirmation when they arrive in person.',
    example: 'Show clear storefront lettering & street context',
  },
  {
    number: '06',
    title: 'Keep location info readable in your caption',
    description:
      'Place the full location block near the top or bottom of your Reel caption instead of burying it inside long hashtag strings.',
    example: 'Location: ABC Coffee House, T. Nagar Branch, Near Pondy Bazaar, Chennai 600017',
  },
];

export const CREATOR_CHECKLIST = [
  'Exact business or shop name included',
  'Branch name added (if the brand has multiple outlets)',
  'Locality / area, city, and state mentioned',
  'PIN code included for accurate area lookup',
  'Recognizable nearby landmark or main road noted',
  'Storefront or signboard briefly visible in the Reel',
];

export const JOURNAL_ARTICLES = [
  {
    slug: 'help-people-find-your-business-through-reels',
    category: 'For Businesses',
    statusLabel: 'Sample Editorial Draft',
    readTime: '3 min read',
    title: 'How to help people find your business through Instagram Reels',
    summary:
      'Simple visual and caption habits that help local cafés, shops, and eateries turn Reel views into real footfall.',
    theme: 'dark-spectrum',
    kicker: 'Local Discovery',
    paragraphs: [
      'Short-form video is one of the fastest ways people hear about independent cafés, bakeries, boutiques, and neighborhood eateries. Yet many great Reels end up buried in a viewer’s saved folder because the exact location was never easy to find.',
      'Start by keeping your exact business name visible on screen for at least two seconds — whether through a brief shot of your signboard or clean overlay text. Follow that up with a concise location block in the caption containing the branch name, locality, city, and PIN code.',
      'When your location details are clear and structured, viewers using tools like SpotLoc can quickly review, verify, and save your place to their personal map for their next outing.',
    ],
  },
  {
    slug: 'why-exact-branch-information-matters',
    category: 'Location Clarity',
    statusLabel: 'Sample Editorial Draft',
    readTime: '2 min read',
    title: 'Why exact branch information matters',
    summary:
      'When a beloved restaurant or café has multiple outlets across a city, naming the exact branch avoids confusion.',
    theme: 'dark-ring',
    kicker: 'Precision',
    paragraphs: [
      'A popular bakery or coffee roaster can easily operate four or five branches within the same metro area — often with different menus, seating, or parking.',
      'Mentioning only the brand name leaves viewers guessing which outlet appeared in the Reel. Adding two extra words — such as “T. Nagar Branch” or “Indiranagar 100ft Road” — removes ambiguity immediately.',
      'Inside SpotLoc’s Manual Entry and Location Analysis screens, branch names have a dedicated field so explorers can keep each outlet distinct on their map.',
    ],
  },
  {
    slug: 'turning-social-discoveries-into-real-world-destinations',
    category: 'Exploration',
    statusLabel: 'Sample Editorial Draft',
    readTime: '4 min read',
    title: 'Turning social media discoveries into real-world destinations',
    summary:
      'A practical workflow for moving interesting places out of cluttered saved folders and onto a map you actually check.',
    theme: 'vibrant-warm',
    kicker: 'Workflow',
    paragraphs: [
      'Almost everyone has dozens of bookmarked Reels of cafés, weekend getaways, and street food spots they meant to visit — and forgot the moment they closed the app.',
      'The missing step is spatial memory: knowing where a place sits relative to the neighborhoods you actually visit. Saving a Reel link alone keeps it trapped in a chronological list; capturing the place name, area, and coordinates puts it on a map.',
      'With SpotLoc, you can enter only the clues you spotted, review the AI-assisted suggestion, and confirm the pin so it is waiting for you the next time you are nearby.',
    ],
  },
  {
    slug: 'how-to-organize-your-favourite-places',
    category: 'Product Guide',
    statusLabel: 'Sample Editorial Draft',
    readTime: '3 min read',
    title: 'How to organize your favourite places',
    summary:
      'Keep cafés, restaurants, shops, and travel spots cleanly sorted in your private SpotLoc collection.',
    theme: 'minimal-violet',
    kicker: 'Organization',
    paragraphs: [
      'A personal discovery map is most useful when you can filter it in seconds — whether you are looking for a quiet coffee shop on a weekday afternoon or a dinner spot across town on Saturday.',
      'Always verify the category and neighborhood during SpotLoc’s Review & Confirm step, and add a short landmark note if the entrance is tucked inside a lane or complex.',
      'Because your saved collection stays private to your account, you can curate it purely around your own tastes and future trips.',
    ],
  },
  {
    slug: 'tips-for-creators-sharing-local-businesses',
    category: 'For Creators',
    statusLabel: 'Sample Editorial Draft',
    readTime: '3 min read',
    title: 'Tips for creators sharing local businesses',
    summary:
      'A six-point location checklist creators can use before publishing any food, travel, or shopping Reel.',
    theme: 'sunset-prism',
    kicker: 'Creator Craft',
    paragraphs: [
      'Audiences appreciate creators who answer “Where is this?” before anyone has to ask in the comments. Sharing clear location details builds trust with followers and delivers genuine value to the local businesses you feature.',
      'Include the exact shop name, branch, locality, city, PIN code, and one recognizable landmark in your caption, and avoid hiding the address inside a wall of hashtags.',
      'Explore SpotLoc’s full Creator Guide page for side-by-side caption comparisons and an interactive pre-publish checklist.',
    ],
  },
];
