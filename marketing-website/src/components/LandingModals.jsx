import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Info,
  KeyRound,
  Lock,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { CREATOR_CHECKLIST, CREATOR_TIPS } from '../data/productData';

function ModalFrame({ title, subtitle, onClose, maxWidth = 'max-w-2xl', children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.16 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className={`bg-white rounded-[28px] w-full ${maxWidth} max-h-[86vh] overflow-y-auto shadow-2xl border border-neutral-200 p-6 sm:p-8`}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200/80 mb-6">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-spotloc-ink">
              {title}
            </h3>
            {subtitle && <p className="text-sm text-spotloc-muted mt-1">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-[#f4f5f7] hover:bg-neutral-200 text-spotloc-ink flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

function DownloadModalContent({ onClose, onScrollTo, onOpenContact }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-[#fafafa] border border-neutral-200 p-2 shrink-0">
          <img
            src={SITE_CONFIG.brand.appIconPath}
            alt="SpotLoc app icon"
            className="w-full h-full object-contain rounded-xl"
          />
        </div>
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ig-pink">
            <Sparkles className="w-3.5 h-3.5" />
            {SITE_CONFIG.brand.editionLabel}
          </span>
          <p className="text-base font-semibold text-spotloc-ink mt-0.5">
            SpotLoc for Android
          </p>
          <p className="text-xs text-spotloc-muted">20 free Reel credits • Private Saved Places</p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#fafafa] border border-neutral-200 p-5 flex items-start gap-3.5">
        <Clock className="w-5 h-5 text-ig-pink shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold text-spotloc-ink">
            Android availability information coming soon.
          </p>
          <p className="mt-1 text-spotloc-muted leading-relaxed">
            SpotLoc Early Access is being prepared for public Android distribution. An official Google Play link will appear here as soon as the store listing is published.
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-spotloc-ink">
        {[
          '20 free Reel credits on sign-up',
          'Floating SpotLoc Pin over Instagram Reels',
          'AI-assisted review before saving',
          'Private map & optional Nearby Alerts',
        ].map((item) => (
          <li key={item} className="flex items-center gap-2 bg-white border border-neutral-200 rounded-xl px-3.5 py-2.5">
            <Check className="w-4 h-4 text-ig-pink shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => {
            onClose();
            onScrollTo('showcase');
          }}
          className="px-5 py-2.5 rounded-full text-sm font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
        >
          Preview 3D App Interface
        </button>
        <button
          type="button"
          onClick={onOpenContact}
          className="px-5 py-2.5 rounded-full text-sm font-medium text-spotloc-ink bg-[#f4f5f7] border border-neutral-200 hover:bg-neutral-100 transition-colors"
        >
          Request Launch Notification
        </button>
      </div>
    </div>
  );
}

function CreatorModalContent() {
  const [checked, setChecked] = useState({});
  const readyCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <p className="text-sm text-spotloc-muted leading-relaxed">
        Help SpotLoc and your audience find businesses accurately by sharing clear location details in your Instagram Reels.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CREATOR_TIPS.slice(0, 4).map((tip) => (
          <div key={tip.number} className="rounded-2xl bg-[#fafafa] border border-neutral-200 p-4">
            <span className="text-[11px] font-bold text-ig-pink">TIP {tip.number}</span>
            <p className="text-sm font-semibold text-spotloc-ink mt-1">{tip.title}</p>
            <p className="text-xs text-spotloc-muted mt-1.5 bg-white border border-neutral-200 rounded-lg px-2.5 py-1.5">
              Example: <span className="font-semibold text-spotloc-ink">{tip.example}</span>
            </p>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-display text-sm font-semibold text-spotloc-ink">
            Interactive Pre-Publish Checklist
          </h4>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#f4f5f7] text-spotloc-ink">
            {readyCount} / {CREATOR_CHECKLIST.length} Ready
          </span>
        </div>
        <div className="space-y-2">
          {CREATOR_CHECKLIST.map((item, idx) => {
            const isChecked = Boolean(checked[idx]);
            return (
              <label
                key={item}
                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                  isChecked ? 'bg-[#fafafa] border-spotloc-ink/40' : 'bg-white border-neutral-200 hover:border-neutral-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    isChecked ? 'ig-gradient-bg text-white' : 'border border-neutral-300 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3" />}
                </span>
                <span className={`text-sm ${isChecked ? 'line-through text-spotloc-muted' : 'text-spotloc-ink font-medium'}`}>
                  {item}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PrivacyModalContent() {
  const rules = [
    {
      Icon: KeyRound,
      title: 'Never asks for your Instagram password',
      text: 'SpotLoc never requests your Instagram login credentials or private account tokens.',
    },
    {
      Icon: Lock,
      title: 'Saved places stay private',
      text: 'Every confirmed place is stored privately for your SpotLoc account — never posted to a public feed.',
    },
    {
      Icon: ShieldCheck,
      title: 'You review before saving & AI is assistive',
      text: 'AI suggestions and map pins are helpful references, not guaranteed business verifications. Edit or confirm before saving.',
    },
    {
      Icon: AlertCircle,
      title: 'Permitted public places only',
      text: 'Submit only public businesses, cafés, restaurants, or venues — never private residential addresses.',
    },
  ];

  return (
    <div className="space-y-4">
      {rules.map(({ Icon, title, text }) => (
        <div key={title} className="rounded-2xl bg-[#fafafa] border border-neutral-200 p-4 flex items-start gap-3.5">
          <span className="w-9 h-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4 text-ig-pink" />
          </span>
          <div>
            <p className="text-sm font-semibold text-spotloc-ink">{title}</p>
            <p className="text-xs sm:text-sm text-spotloc-muted mt-1 leading-relaxed">{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ContactModalContent({ initialPlanName }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: initialPlanName
      ? `Please notify me when the ${initialPlanName} plan or public Android release becomes available.`
      : '',
  });
  const [errors, setErrors] = useState({});
  const [validated, setValidated] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (!form.message.trim() || form.message.trim().length < 8) next.message = 'Please enter a short message.';
    setErrors(next);
    setValidated(Object.keys(next).length === 0);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#f8f9fa] border border-neutral-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-spotloc-muted">
        <Info className="w-4 h-4 text-ig-purple shrink-0 mt-0.5" />
        <span>
          <strong className="text-spotloc-ink">Honest Status:</strong> Client-side validation is active. Live message delivery will activate once an official contact endpoint is configured in <code className="px-1 rounded bg-white border border-neutral-200">siteConfig.js</code>.
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="modal-name" className="block text-xs font-semibold text-spotloc-ink mb-1.5">
              Your Name
            </label>
            <input
              id="modal-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Full name"
              className="w-full rounded-xl border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-sm text-spotloc-ink focus:bg-white focus:border-spotloc-ink outline-none"
            />
            {errors.name && <p role="alert" className="mt-1 text-xs text-rose-600">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="modal-email" className="block text-xs font-semibold text-spotloc-ink mb-1.5">
              Email Address
            </label>
            <input
              id="modal-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-sm text-spotloc-ink focus:bg-white focus:border-spotloc-ink outline-none"
            />
            {errors.email && <p role="alert" className="mt-1 text-xs text-rose-600">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="modal-message" className="block text-xs font-semibold text-spotloc-ink mb-1.5">
            Message
          </label>
          <textarea
            id="modal-message"
            rows={4}
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            placeholder="Questions, feedback, or launch notification request..."
            className="w-full rounded-xl border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-sm text-spotloc-ink focus:bg-white focus:border-spotloc-ink outline-none resize-y"
          />
          {errors.message && <p role="alert" className="mt-1 text-xs text-rose-600">{errors.message}</p>}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
        >
          <Send className="w-4 h-4" />
          <span>Validate Message</span>
        </button>
      </form>

      {validated && (
        <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-sm text-emerald-950">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Form validated cleanly.</p>
            <p className="text-xs text-emerald-900/85 mt-0.5">
              No email was sent because a live contact backend is not yet connected on this static site.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LandingModals({
  activeModal,
  comingSoonPlan,
  zoomedImage,
  onCloseModal,
  onCloseZoom,
  onScrollTo,
  onOpenModal,
}) {
  return (
    <>
      {activeModal === 'download' && (
        <ModalFrame
          title="Download SpotLoc"
          subtitle="Early Access • Manual Launch Edition"
          onClose={onCloseModal}
        >
          <DownloadModalContent
            onClose={onCloseModal}
            onScrollTo={onScrollTo}
            onOpenContact={() => onOpenModal('contact')}
          />
        </ModalFrame>
      )}

      {activeModal === 'creator' && (
        <ModalFrame
          title="Creator & Influencer Location Guide"
          subtitle="Help followers discover the real places behind your Reels"
          onClose={onCloseModal}
        >
          <CreatorModalContent />
        </ModalFrame>
      )}

      {activeModal === 'privacy' && (
        <ModalFrame
          title="Privacy, Trust & Usage Guidelines"
          subtitle="Clear commitments built around consent and private collections"
          onClose={onCloseModal}
        >
          <PrivacyModalContent />
        </ModalFrame>
      )}

      {activeModal === 'contact' && (
        <ModalFrame
          title={comingSoonPlan ? `${comingSoonPlan.name} Plan — Coming Soon` : 'Contact & Launch Updates'}
          subtitle={
            comingSoonPlan
              ? `${comingSoonPlan.price} (${comingSoonPlan.creditsLabel}) — Subscriptions are coming soon. No payments are currently accepted.`
              : 'Questions, product feedback, or creator partnerships'
          }
          onClose={onCloseModal}
        >
          <ContactModalContent initialPlanName={comingSoonPlan?.name} />
        </ModalFrame>
      )}

      {/* Fullscreen Real App Screenshot Lightbox */}
      {zoomedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={onCloseZoom}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={zoomedImage.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full flex flex-col items-center"
          >
            <button
              type="button"
              onClick={onCloseZoom}
              aria-label="Close fullscreen screenshot"
              className="self-end mb-3 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-[270px] sm:w-[310px] rounded-[40px] bg-[#181820] p-[10px] border border-white/20 shadow-2xl">
              <div className="rounded-[30px] overflow-hidden aspect-[9/19.5] bg-black">
                <img
                  src={zoomedImage.src}
                  alt={zoomedImage.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="mt-4 text-center text-white max-w-sm">
              <p className="font-display text-lg font-semibold">{zoomedImage.title}</p>
              {zoomedImage.description && (
                <p className="mt-1 text-xs sm:text-sm text-white/75">{zoomedImage.description}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
