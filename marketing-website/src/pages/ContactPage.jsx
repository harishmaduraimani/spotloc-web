import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Briefcase,
  CheckCircle2,
  Film,
  HelpCircle,
  Info,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import { SITE_CONFIG } from '../config/siteConfig';

const ENQUIRY_CATEGORIES = [
  {
    id: 'general',
    label: 'General Enquiries',
    desc: 'Questions about SpotLoc, roadmap updates, or Early Access.',
    Icon: Mail,
  },
  {
    id: 'support',
    label: 'Support',
    desc: 'Help with Manual Entry, Android Floating Pin, or your account.',
    Icon: HelpCircle,
  },
  {
    id: 'feedback',
    label: 'Feedback',
    desc: 'Feature requests, UX suggestions, or bug reports.',
    Icon: MessageSquare,
  },
  {
    id: 'business',
    label: 'Business Enquiries',
    desc: 'Local business visibility and commercial conversations.',
    Icon: Briefcase,
  },
  {
    id: 'creator',
    label: 'Creator Partnerships',
    desc: 'Collaborations with food, travel, and lifestyle Reel creators.',
    Icon: Film,
  },
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic');
  const validTopic = ENQUIRY_CATEGORIES.some((c) => c.id === initialTopic) ? initialTopic : 'general';

  const [category, setCategory] = useState(validTopic);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submittedPreview, setSubmittedPreview] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedPreview(false);
      return;
    }
    setSubmittedPreview(true);
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const supportEmail = SITE_CONFIG.urls.supportEmail;

  return (
    <>
      <PageMeta
        title="Contact — SpotLoc"
        description="Get in touch with SpotLoc for general enquiries, support, product feedback, business enquiries, or creator partnerships."
        path="/contact"
      />

      <section className="bg-white pt-16 pb-14 sm:pt-24 sm:pb-20 border-b border-neutral-200/80">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            Contact
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-[56px] font-medium tracking-[-0.035em] leading-[1.06] text-spotloc-ink max-w-3xl">
            We would love to hear from you.
          </h1>
          <p className="mt-5 text-base sm:text-[18px] text-spotloc-muted max-w-2xl leading-relaxed">
            Reach out for product support, feedback, business conversations, or creator collaborations.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Enquiry Categories */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-display text-xl font-medium text-spotloc-ink mb-4">
              Choose an enquiry category
            </h2>

            {ENQUIRY_CATEGORIES.map(({ id, label, desc, Icon }) => {
              const active = category === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCategory(id)}
                  className={`w-full text-left rounded-2xl p-4 border transition-all flex items-start gap-3.5 ${
                    active
                      ? 'bg-spotloc-ink text-white border-spotloc-ink'
                      : 'bg-white text-spotloc-ink border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      active ? 'ig-gradient-bg text-white' : 'bg-[#f4f5f7] text-spotloc-ink'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-medium">{label}</p>
                    <p className={`text-xs mt-0.5 leading-relaxed ${active ? 'text-white/75' : 'text-spotloc-muted'}`}>
                      {desc}
                    </p>
                  </div>
                </button>
              );
            })}

            <div className="rounded-2xl bg-[#fafafa] border border-neutral-200 p-5 mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-spotloc-muted mb-1.5">
                Official Contact Email
              </p>
              {supportEmail ? (
                <a
                  href={`mailto:${supportEmail}`}
                  className="text-sm font-medium text-spotloc-ink hover:text-ig-pink transition-colors"
                >
                  {supportEmail}
                </a>
              ) : (
                <p className="text-xs text-spotloc-muted leading-relaxed">
                  Official support email is not yet configured for this static build. Set{' '}
                  <code className="px-1.5 py-0.5 rounded bg-white border border-neutral-200 text-spotloc-ink">
                    SITE_CONFIG.urls.supportEmail
                  </code>{' '}
                  before public launch.
                </p>
              )}
            </div>
          </div>

          {/* Validated Contact Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-[28px] bg-white border border-neutral-200 p-7 sm:p-10">
              <div className="mb-6">
                <h2 className="font-display text-2xl font-medium text-spotloc-ink">
                  Send a message
                </h2>
                <p className="mt-1 text-sm text-spotloc-muted">
                  Topic:{' '}
                  <span className="font-semibold text-spotloc-ink">
                    {ENQUIRY_CATEGORIES.find((c) => c.id === category)?.label}
                  </span>
                </p>
              </div>

              {!SITE_CONFIG.contact.formDeliveryConfigured && (
                <div className="mb-6 rounded-2xl bg-[#f8f9fa] border border-neutral-200 p-4 flex items-start gap-3">
                  <Info className="w-4 h-4 text-ig-purple shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-spotloc-muted leading-relaxed">
                    <strong className="text-spotloc-ink">Configuration Notice:</strong> Client-side validation is active, and live email delivery will activate once a backend endpoint or official support address is connected in{' '}
                    <code className="px-1 py-0.5 rounded bg-white border border-neutral-200 text-xs text-spotloc-ink">
                      siteConfig.js
                    </code>.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-spotloc-ink mb-2">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Full name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-xl border border-neutral-200 bg-[#fafafa] px-4 py-3 text-sm text-spotloc-ink placeholder:text-neutral-400 focus:bg-white focus:border-spotloc-ink outline-none transition-colors"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-spotloc-ink mb-2">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-xl border border-neutral-200 bg-[#fafafa] px-4 py-3 text-sm text-spotloc-ink placeholder:text-neutral-400 focus:bg-white focus:border-spotloc-ink outline-none transition-colors"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-spotloc-ink mb-2">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange('subject')}
                    placeholder="How can we help?"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full rounded-xl border border-neutral-200 bg-[#fafafa] px-4 py-3 text-sm text-spotloc-ink placeholder:text-neutral-400 focus:bg-white focus:border-spotloc-ink outline-none transition-colors"
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-spotloc-ink mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Share your question, feedback, or partnership note..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-xl border border-neutral-200 bg-[#fafafa] px-4 py-3 text-sm text-spotloc-ink placeholder:text-neutral-400 focus:bg-white focus:border-spotloc-ink outline-none transition-colors resize-y"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Validate &amp; Prepare Message</span>
                </button>
              </form>

              {submittedPreview && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="text-sm text-emerald-950">
                    <p className="font-semibold">Your message passed validation.</p>
                    <p className="mt-1 text-emerald-900/85 leading-relaxed">
                      No email was transmitted because a live contact backend is not yet configured on this static site.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
