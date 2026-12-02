import {
  AlertCircle,
  Bell,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coffee,
  Compass,
  CreditCard,
  Crosshair,
  Edit3,
  ExternalLink,
  Film,
  Heart,
  Home,
  Info,
  Layers,
  Lock,
  Map,
  MapPin,
  Navigation,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  User,
  Utensils,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

function AppBottomNav({ active = 'home' }) {
  const tabs = [
    { id: 'home', label: 'Map', Icon: Map },
    { id: 'add', label: 'Add', Icon: Plus },
    { id: 'saved', label: 'Saved', Icon: Bookmark },
    { id: 'profile', label: 'Profile', Icon: User },
  ];

  return (
    <div className="mt-auto bg-white border-t border-spotloc-ink/8 px-3 py-2 flex items-center justify-around">
      {tabs.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <div key={id} className="flex flex-col items-center gap-0.5">
            <span
              className={`w-7 h-7 rounded-xl flex items-center justify-center ${
                isActive ? 'spotloc-gradient-bg text-white shadow-sm' : 'text-spotloc-muted'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </span>
            <span className={`text-[9px] font-bold ${isActive ? 'text-spotloc-magenta' : 'text-spotloc-muted'}`}>
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function StylizedMapCanvas({ pins = [], showUserDot = true, compact = false }) {
  return (
    <div
      className={`relative w-full ${
        compact ? 'h-32' : 'flex-1 min-h-[190px]'
      } rounded-2xl overflow-hidden border border-spotloc-ink/8 bg-[#f5f3f7]`}
    >
      {/* Subtle light cartographic street grid */}
      <svg
        viewBox="0 0 280 220"
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        <rect width="280" height="220" fill="#f7f4fa" />
        {/* Park blocks */}
        <rect x="14" y="18" width="56" height="44" rx="8" fill="#e8f6ee" />
        <rect x="195" y="136" width="66" height="58" rx="10" fill="#e8f6ee" />
        {/* Water / canal tint */}
        <path d="M0 162 Q 95 148 158 220 L 0 220 Z" fill="#e9f2fc" />
        {/* Roads */}
        <path d="M0 78 L 280 62" stroke="#ffffff" strokeWidth="9" />
        <path d="M0 132 L 280 120" stroke="#ffffff" strokeWidth="6" />
        <path d="M96 0 L 116 220" stroke="#ffffff" strokeWidth="9" />
        <path d="M188 0 L 172 220" stroke="#ffffff" strokeWidth="7" />
        <path d="M24 0 L 42 220" stroke="#ffffff" strokeWidth="4" />
        {/* Subtle secondary lanes */}
        <path d="M96 74 L 188 126" stroke="#f0eaf5" strokeWidth="3" />
      </svg>

      {showUserDot && (
        <div className="absolute left-[42%] top-[56%] -translate-x-1/2 -translate-y-1/2">
          <span className="absolute -inset-2.5 rounded-full bg-spotloc-purple/20 animate-pulse" />
          <span className="relative block w-3 h-3 rounded-full bg-spotloc-purple border-2 border-white shadow" />
        </div>
      )}

      {pins.map((pin) => (
        <div
          key={pin.label}
          style={{ left: pin.x, top: pin.y }}
          className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center"
        >
          <span
            className={`px-1.5 py-0.5 rounded-full text-[8px] font-bold shadow-sm mb-0.5 whitespace-nowrap ${
              pin.active
                ? 'bg-spotloc-ink text-white'
                : 'bg-white/95 text-spotloc-ink border border-spotloc-ink/10'
            }`}
          >
            {pin.label}
          </span>
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center shadow-md border-2 border-white ${
              pin.active ? 'spotloc-gradient-bg text-white scale-110' : 'bg-spotloc-pink text-white'
            }`}
          >
            <MapPin className="w-3 h-3" />
          </span>
        </div>
      ))}
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-2.5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <img
            src={SITE_CONFIG.brand.logoPath}
            alt=""
            className="w-5 h-5 object-contain"
          />
          <div>
            <p className="text-[11px] font-extrabold text-spotloc-ink leading-tight">SpotLoc</p>
            <p className="text-[8px] text-spotloc-muted font-semibold">Early Access</p>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-spotloc-blush text-spotloc-magenta text-[9px] font-extrabold">
          18 / 20 credits
        </span>
      </div>

      {/* Quick category chips */}
      <div className="px-3.5 pb-2 flex items-center gap-1.5 overflow-hidden">
        {['All', 'Cafés', 'Food', 'Shops'].map((cat, idx) => (
          <span
            key={cat}
            className={`px-2.5 py-1 rounded-full text-[9px] font-bold ${
              idx === 0
                ? 'spotloc-gradient-bg text-white'
                : 'bg-white text-spotloc-muted border border-spotloc-ink/8'
            }`}
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Map canvas */}
      <div className="px-3.5 flex-1 flex flex-col gap-2 pb-2">
        <StylizedMapCanvas
          pins={[
            { x: '34%', y: '44%', label: 'ABC Coffee House', active: true },
            { x: '72%', y: '34%', label: 'Bistro Lane' },
            { x: '68%', y: '74%', label: 'Craft Studio' },
          ]}
        />

        {/* Bottom quick card */}
        <div className="bg-white rounded-2xl p-2.5 border border-spotloc-ink/8 shadow-sm">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 text-[8px] font-extrabold text-spotloc-purple bg-spotloc-lilac px-1.5 py-0.5 rounded-full">
                <Coffee className="w-2.5 h-2.5" /> Café • Saved
              </span>
              <p className="text-[11px] font-extrabold text-spotloc-ink mt-1">
                ABC Coffee House — T. Nagar
              </p>
              <p className="text-[9px] text-spotloc-muted">Near Pondy Bazaar, Chennai 600017</p>
            </div>
            <span className="w-7 h-7 rounded-xl bg-spotloc-blush text-spotloc-pink flex items-center justify-center shrink-0">
              <Navigation className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>

      <AppBottomNav active="home" />
    </div>
  );
}

function AddReelScreen() {
  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-3 pb-2">
        <p className="text-[12px] font-extrabold text-spotloc-ink">Add a Reel</p>
        <p className="text-[9px] text-spotloc-muted">Choose how you want to discover this place</p>
      </div>

      <div className="px-3.5 flex-1 flex flex-col gap-2.5 overflow-hidden pb-2">
        {/* Option A: Automatic Coming Soon */}
        <div className="bg-white rounded-2xl p-3 border border-spotloc-ink/8 opacity-90">
          <div className="flex items-center justify-between mb-1">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-spotloc-ink">
              <Sparkles className="w-3 h-3 text-spotloc-purple" />
              Automatic Reel Extraction
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-spotloc-lilac text-spotloc-purple text-[8px] font-extrabold">
              COMING SOON
            </span>
          </div>
          <p className="text-[9px] text-spotloc-muted leading-snug mb-2">
            Being prepared for a future update. Use Manual Entry to discover and save places now.
          </p>
          <div className="w-full py-1.5 rounded-xl bg-spotloc-bg text-spotloc-muted text-center text-[9px] font-bold border border-spotloc-ink/8">
            Coming Soon
          </div>
        </div>

        {/* Option B: Manual Entry Active */}
        <div className="bg-white rounded-2xl p-3 border-2 border-spotloc-pink/35 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-spotloc-ink">
              <Edit3 className="w-3 h-3 text-spotloc-pink" />
              Manual Entry
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-spotloc-blush text-spotloc-magenta text-[8px] font-extrabold">
              ACTIVE
            </span>
          </div>
          <p className="text-[9px] text-spotloc-muted leading-snug mb-2.5">
            Enter any details you spotted in the Reel — business name, caption, area, city, or PIN code.
          </p>
          <div className="w-full py-2 rounded-xl spotloc-gradient-bg text-white text-center text-[10px] font-extrabold shadow-sm">
            Open Manual Entry
          </div>
        </div>

        {/* Creator note */}
        <div className="bg-spotloc-lilac/60 rounded-xl px-2.5 py-2 flex items-center gap-2">
          <Film className="w-3.5 h-3.5 text-spotloc-purple shrink-0" />
          <p className="text-[8.5px] text-spotloc-ink font-medium leading-tight">
            Only submit details from Reels you have permission to share.
          </p>
        </div>
      </div>

      <AppBottomNav active="add" />
    </div>
  );
}

function ManualEntryScreen() {
  const fields = [
    { label: 'Instagram Reel URL (optional)', value: 'instagram.com/reel/example' },
    { label: 'Business / Shop Name', value: 'ABC Coffee House' },
    { label: 'Branch Name (optional)', value: 'T. Nagar Branch' },
    { label: 'Locality / Area & City', value: 'T. Nagar, Chennai' },
    { label: 'State & PIN Code', value: 'Tamil Nadu • 600017' },
    { label: 'Nearby Landmark (optional)', value: 'Near Pondy Bazaar' },
  ];

  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-3 pb-1.5 flex items-center justify-between">
        <div>
          <p className="text-[12px] font-extrabold text-spotloc-ink">Manual Entry</p>
          <p className="text-[8.5px] text-spotloc-muted">Fill only what you know</p>
        </div>
        <span className="text-[8px] font-bold px-2 py-0.5 rounded-full bg-white border border-spotloc-ink/10 text-spotloc-muted">
          12 flexible fields
        </span>
      </div>

      <div className="px-3.5 flex-1 flex flex-col gap-1.5 overflow-hidden pb-2">
        {fields.map((f) => (
          <div key={f.label} className="bg-white rounded-xl px-2.5 py-1.5 border border-spotloc-ink/8">
            <p className="text-[7.5px] font-bold uppercase tracking-wider text-spotloc-muted">
              {f.label}
            </p>
            <p className="text-[9.5px] font-semibold text-spotloc-ink truncate">{f.value}</p>
          </div>
        ))}

        <div className="mt-auto pt-1">
          <div className="w-full py-2 rounded-xl spotloc-gradient-bg text-white text-center text-[10px] font-extrabold shadow-sm flex items-center justify-center gap-1.5">
            <Sparkles className="w-3 h-3" />
            <span>Discover This Place</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LocationAnalysisScreen() {
  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-3 pb-2 flex items-center justify-between">
        <div>
          <p className="text-[12px] font-extrabold text-spotloc-ink">Review &amp; Confirm</p>
          <p className="text-[8.5px] text-spotloc-muted">Verify details before saving</p>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[8px] font-extrabold">
          Map Match Found
        </span>
      </div>

      <div className="px-3.5 flex-1 flex flex-col gap-2 overflow-hidden pb-2">
        <div className="bg-white rounded-2xl p-2.5 border border-spotloc-ink/8">
          <p className="text-[8px] font-extrabold uppercase tracking-wider text-spotloc-muted mb-1">
            Entered by You
          </p>
          <p className="text-[10.5px] font-extrabold text-spotloc-ink">ABC Coffee House (T. Nagar)</p>
          <p className="text-[8.5px] text-spotloc-muted">Near Pondy Bazaar, Chennai, 600017</p>
        </div>

        <div className="bg-white rounded-2xl p-2.5 border border-spotloc-purple/25">
          <div className="flex items-center justify-between mb-1">
            <span className="inline-flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-wider text-spotloc-purple">
              <Sparkles className="w-2.5 h-2.5" /> AI-Assisted Suggestion
            </span>
            <span className="text-[8px] font-bold text-spotloc-muted">Editable</span>
          </div>
          <p className="text-[10px] font-bold text-spotloc-ink">Category: Café &amp; Specialty Coffee</p>
          <p className="text-[8.5px] text-spotloc-muted mt-0.5">
            Coordinates: 13.0418° N, 80.2341° E • OpenStreetMap
          </p>
          <div className="mt-1.5 flex items-start gap-1 text-[8px] text-spotloc-muted bg-spotloc-bg p-1.5 rounded-lg">
            <Info className="w-3 h-3 text-spotloc-pink shrink-0 mt-0.5" />
            <span>AI suggestions are not guaranteed — edit any field before saving.</span>
          </div>
        </div>

        <StylizedMapCanvas
          compact
          showUserDot={false}
          pins={[{ x: '52%', y: '62%', label: 'ABC Coffee House', active: true }]}
        />

        <div className="mt-auto grid grid-cols-2 gap-1.5">
          <div className="py-2 rounded-xl bg-white border border-spotloc-ink/10 text-spotloc-ink text-center text-[9.5px] font-bold">
            Edit Details
          </div>
          <div className="py-2 rounded-xl spotloc-gradient-bg text-white text-center text-[9.5px] font-extrabold shadow-sm">
            Confirm &amp; Save
          </div>
        </div>
      </div>
    </div>
  );
}

function ExploreMapScreen() {
  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-2.5 pb-2">
        <div className="bg-white rounded-xl px-2.5 py-1.5 border border-spotloc-ink/10 flex items-center gap-1.5">
          <Search className="w-3 h-3 text-spotloc-muted" />
          <span className="text-[9.5px] text-spotloc-muted">Search saved places or city...</span>
        </div>
      </div>

      <div className="px-3.5 flex-1 flex flex-col gap-2 pb-2">
        <div className="relative flex-1 flex flex-col">
          <StylizedMapCanvas
            pins={[
              { x: '26%', y: '38%', label: 'Artisan Bakery' },
              { x: '58%', y: '56%', label: 'ABC Coffee House', active: true },
              { x: '78%', y: '32%', label: 'Spice Courtyard' },
              { x: '35%', y: '78%', label: 'Book Loft' },
            ]}
          />
          <span className="absolute right-2.5 bottom-2.5 w-7 h-7 rounded-full bg-white border border-spotloc-ink/10 shadow flex items-center justify-center text-spotloc-ink">
            <Crosshair className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="bg-white rounded-2xl p-2.5 border border-spotloc-ink/8 flex items-center justify-between">
          <div>
            <p className="text-[10.5px] font-extrabold text-spotloc-ink">4 Places in View</p>
            <p className="text-[8.5px] text-spotloc-muted">Chennai • OpenStreetMap tiles</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-spotloc-blush text-spotloc-magenta text-[8.5px] font-extrabold">
            Filter
          </span>
        </div>
      </div>

      <AppBottomNav active="home" />
    </div>
  );
}

function SavedPlacesScreen() {
  const places = [
    { name: 'ABC Coffee House', area: 'T. Nagar, Chennai', cat: 'Café', Icon: Coffee },
    { name: 'Spice Courtyard', area: 'Indiranagar, Bengaluru', cat: 'Restaurant', Icon: Utensils },
    { name: 'Loom & Clay Studio', area: 'Bandra West, Mumbai', cat: 'Shop', Icon: ShoppingBag },
    { name: 'Sunrise View Café', area: 'Fort Kochi, Kerala', cat: 'Café', Icon: Coffee },
  ];

  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-3 pb-2 flex items-center justify-between">
        <div>
          <p className="text-[12px] font-extrabold text-spotloc-ink">Saved Places</p>
          <p className="text-[8.5px] text-spotloc-muted">Private to your account</p>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-spotloc-ink/8 text-[8px] font-bold text-spotloc-muted">
          <Lock className="w-2.5 h-2.5 text-spotloc-pink" /> Private
        </span>
      </div>

      <div className="px-3.5 flex-1 flex flex-col gap-2 overflow-hidden pb-2">
        {places.map(({ name, area, cat, Icon }) => (
          <div
            key={name}
            className="bg-white rounded-2xl p-2.5 border border-spotloc-ink/8 flex items-center gap-2.5"
          >
            <span className="w-8 h-8 rounded-xl bg-spotloc-blush text-spotloc-magenta flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10.5px] font-extrabold text-spotloc-ink truncate">{name}</p>
              <p className="text-[8.5px] text-spotloc-muted truncate">{area}</p>
            </div>
            <span className="text-[8px] font-bold px-2 py-0.5 rounded-full bg-spotloc-bg text-spotloc-muted">
              {cat}
            </span>
          </div>
        ))}
      </div>

      <AppBottomNav active="saved" />
    </div>
  );
}

function PlaceDetailsScreen() {
  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-3 pb-2 flex items-center justify-between">
        <span className="text-[9px] font-bold text-spotloc-muted">Place Details</span>
        <span className="w-6 h-6 rounded-full bg-white border border-spotloc-ink/10 flex items-center justify-center text-spotloc-pink">
          <Heart className="w-3 h-3" />
        </span>
      </div>

      <div className="px-3.5 flex-1 flex flex-col gap-2 overflow-hidden pb-2">
        <StylizedMapCanvas
          compact
          showUserDot={false}
          pins={[{ x: '50%', y: '62%', label: 'ABC Coffee House', active: true }]}
        />

        <div className="bg-white rounded-2xl p-3 border border-spotloc-ink/8 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded-full bg-spotloc-blush text-spotloc-magenta text-[8px] font-extrabold">
              Café
            </span>
            <span className="inline-flex items-center gap-1 text-[8px] font-bold text-emerald-700">
              <CheckCircle2 className="w-2.5 h-2.5" /> User Confirmed
            </span>
          </div>
          <p className="text-[12px] font-extrabold text-spotloc-ink">ABC Coffee House</p>
          <p className="text-[9px] text-spotloc-muted">
            T. Nagar Branch • Near Pondy Bazaar, T. Nagar, Chennai, Tamil Nadu 600017
          </p>
          <div className="pt-1 border-t border-spotloc-ink/6 flex items-center justify-between text-[8.5px] text-spotloc-muted">
            <span>Saved from Manual Entry</span>
            <span className="inline-flex items-center gap-0.5 text-spotloc-purple font-bold">
              Reel Link <ExternalLink className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-1.5">
          <div className="py-2 rounded-xl bg-white border border-spotloc-ink/10 text-spotloc-ink text-center text-[9.5px] font-bold flex items-center justify-center gap-1">
            <Edit3 className="w-3 h-3" /> Edit
          </div>
          <div className="py-2 rounded-xl spotloc-gradient-bg text-white text-center text-[9.5px] font-extrabold flex items-center justify-center gap-1">
            <Navigation className="w-3 h-3" /> Open Maps
          </div>
        </div>
      </div>
    </div>
  );
}

function NearbyAlertsScreen() {
  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-3 pb-2">
        <p className="text-[12px] font-extrabold text-spotloc-ink">Nearby Alerts</p>
        <p className="text-[8.5px] text-spotloc-muted">Optional proximity check for saved spots</p>
      </div>

      <div className="px-3.5 flex-1 flex flex-col gap-2.5 pb-2">
        <div className="bg-white rounded-2xl p-3 border border-spotloc-ink/8">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-spotloc-ink">
              <Bell className="w-3.5 h-3.5 text-spotloc-pink" />
              Nearby Discovery Alerts
            </span>
            <span className="w-8 h-4.5 rounded-full spotloc-gradient-bg p-0.5 flex justify-end">
              <span className="w-3.5 h-3.5 rounded-full bg-white" />
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[9px]">
              <span className="text-spotloc-muted font-semibold">Alert Radius</span>
              <span className="font-extrabold text-spotloc-magenta">1.5 km</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-spotloc-blush overflow-hidden">
              <div className="w-2/5 h-full spotloc-gradient-bg rounded-full" />
            </div>
            <div className="flex justify-between text-[7.5px] text-spotloc-muted">
              <span>100 m</span>
              <span>5 km</span>
              <span>10 km</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-2.5 border border-spotloc-ink/8 space-y-2">
          <p className="text-[9px] font-extrabold text-spotloc-ink">Within Selected Radius</p>
          <div className="flex items-center justify-between bg-spotloc-bg rounded-xl p-2">
            <div>
              <p className="text-[9.5px] font-bold text-spotloc-ink">ABC Coffee House</p>
              <p className="text-[8px] text-spotloc-muted">T. Nagar • ~650 m away</p>
            </div>
            <span className="text-[8px] font-extrabold text-spotloc-purple">View</span>
          </div>
          <div className="flex items-center justify-between bg-spotloc-bg rounded-xl p-2">
            <div>
              <p className="text-[9.5px] font-bold text-spotloc-ink">Craft Studio</p>
              <p className="text-[8px] text-spotloc-muted">Pondy Bazaar • ~1.2 km away</p>
            </div>
            <span className="text-[8px] font-extrabold text-spotloc-purple">View</span>
          </div>
        </div>

        <div className="mt-auto py-2 rounded-xl spotloc-gradient-bg text-white text-center text-[9.5px] font-extrabold">
          Scan Nearby Saved Places
        </div>
      </div>
    </div>
  );
}

function ProfileScreen() {
  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-3 pb-2">
        <div className="bg-white rounded-2xl p-3 border border-spotloc-ink/8 flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-full spotloc-gradient-bg text-white flex items-center justify-center font-extrabold text-xs">
            EX
          </span>
          <div>
            <p className="text-[11px] font-extrabold text-spotloc-ink">Explorer Account</p>
            <span className="text-[8px] font-bold px-2 py-0.5 rounded-full bg-spotloc-blush text-spotloc-magenta">
              Free Explorer • Early Access
            </span>
          </div>
        </div>
      </div>

      <div className="px-3.5 flex-1 flex flex-col gap-2 pb-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white rounded-xl p-2.5 border border-spotloc-ink/8 text-center">
            <p className="text-[14px] font-extrabold text-spotloc-pink">18</p>
            <p className="text-[8px] font-semibold text-spotloc-muted">Credits Left</p>
          </div>
          <div className="bg-white rounded-xl p-2.5 border border-spotloc-ink/8 text-center">
            <p className="text-[14px] font-extrabold text-spotloc-purple">12</p>
            <p className="text-[8px] font-semibold text-spotloc-muted">Saved Places</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-spotloc-ink/8 divide-y divide-spotloc-ink/6">
          {[
            { label: 'Floating SpotLoc Pin', Icon: Compass, badge: 'On' },
            { label: 'Creator Location Guide', Icon: Film },
            { label: 'Nearby Alert Radius', Icon: Sliders },
            { label: 'Subscription & Credits', Icon: CreditCard },
            { label: 'Privacy & Account', Icon: ShieldCheck },
          ].map(({ label, Icon, badge }) => (
            <div key={label} className="px-2.5 py-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[9.5px] font-semibold text-spotloc-ink">
                <Icon className="w-3.5 h-3.5 text-spotloc-pink" />
                {label}
              </span>
              <span className="inline-flex items-center gap-1">
                {badge && (
                  <span className="text-[8px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                    {badge}
                  </span>
                )}
                <ChevronRight className="w-3 h-3 text-spotloc-muted" />
              </span>
            </div>
          ))}
        </div>
      </div>

      <AppBottomNav active="profile" />
    </div>
  );
}

function SubscriptionScreen() {
  const plans = [
    { name: 'FREE', price: '₹0', credits: '20 credits', active: true },
    { name: 'STARTER', price: '₹99', credits: '100 proposed', active: false },
    { name: 'PRO', price: '₹199', credits: '250 proposed', active: false },
    { name: 'PREMIUM', price: '₹499', credits: '500 proposed', active: false },
  ];

  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-3 pb-2">
        <p className="text-[12px] font-extrabold text-spotloc-ink">Plans &amp; Credits</p>
        <p className="text-[8.5px] text-spotloc-muted">No payments accepted during Early Access</p>
      </div>

      <div className="px-3.5 flex-1 flex flex-col gap-1.5 pb-2">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-xl p-2.5 border flex items-center justify-between ${
              p.active
                ? 'bg-white border-spotloc-pink/40 shadow-sm'
                : 'bg-white/80 border-spotloc-ink/8'
            }`}
          >
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-extrabold text-spotloc-ink">{p.name}</span>
                <span
                  className={`text-[7.5px] font-extrabold px-1.5 py-0.5 rounded-full ${
                    p.active
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-spotloc-lilac text-spotloc-purple'
                  }`}
                >
                  {p.active ? 'ACTIVE' : 'COMING SOON'}
                </span>
              </div>
              <p className="text-[8.5px] text-spotloc-muted">{p.credits}</p>
            </div>
            <p className="text-[12px] font-extrabold text-spotloc-ink">{p.price}</p>
          </div>
        ))}

        <div className="mt-auto bg-spotloc-blush/70 rounded-xl p-2 flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-spotloc-magenta shrink-0 mt-0.5" />
          <p className="text-[8px] text-spotloc-ink font-medium leading-snug">
            Paid subscriptions are coming soon. No payments are currently accepted through SpotLoc.
          </p>
        </div>
      </div>
    </div>
  );
}

function CreatorGuidanceScreen() {
  const tips = [
    'Mention the exact business or shop name',
    'Include branch, locality, city & PIN code',
    'Show the storefront or nearby landmark',
    'Add clear location details in the caption',
  ];

  return (
    <div className="flex flex-col h-full bg-spotloc-bg">
      <div className="px-3.5 pt-3 pb-2">
        <span className="inline-flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-wider text-spotloc-purple bg-spotloc-lilac px-2 py-0.5 rounded-full">
          <Film className="w-2.5 h-2.5" /> Creator Guide
        </span>
        <p className="text-[11.5px] font-extrabold text-spotloc-ink mt-1">
          Help followers find every place
        </p>
      </div>

      <div className="px-3.5 flex-1 flex flex-col gap-2 pb-2">
        <div className="bg-white rounded-2xl p-2.5 border border-spotloc-ink/8 space-y-1.5">
          {tips.map((tip) => (
            <div key={tip} className="flex items-start gap-1.5">
              <span className="w-4 h-4 rounded-full bg-spotloc-blush text-spotloc-magenta flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-2.5 h-2.5" />
              </span>
              <span className="text-[9px] font-semibold text-spotloc-ink leading-snug">{tip}</span>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-2.5 border border-emerald-200">
          <p className="text-[8px] font-extrabold uppercase tracking-wider text-emerald-700 mb-1">
            Better Reel Caption Example
          </p>
          <p className="text-[9px] text-spotloc-ink font-semibold leading-snug">
            “Visited ABC Coffee House, T. Nagar Branch, near Pondy Bazaar, Chennai 600017.”
          </p>
        </div>

        <div className="mt-auto py-2 rounded-xl spotloc-gradient-bg text-white text-center text-[9.5px] font-extrabold">
          Open Manual Entry
        </div>
      </div>
    </div>
  );
}

const SCREEN_MAP = {
  home: HomeScreen,
  'add-reel': AddReelScreen,
  'manual-entry': ManualEntryScreen,
  'location-analysis': LocationAnalysisScreen,
  'explore-map': ExploreMapScreen,
  'saved-places': SavedPlacesScreen,
  'place-details': PlaceDetailsScreen,
  'nearby-alerts': NearbyAlertsScreen,
  profile: ProfileScreen,
  subscription: SubscriptionScreen,
  'creator-guidance': CreatorGuidanceScreen,
};

export default function AppScreenPreview({ screenId }) {
  const Component = SCREEN_MAP[screenId] || HomeScreen;
  return <Component />;
}
