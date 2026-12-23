import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { LEGAL_DOCUMENTS, LegalPageKey } from '../i18n/dataLegalPages';
import { WhatsAppIcon } from './WhatsAppIcon';

interface StoredContactSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  createdAt: string;
}

const CONTACT_STORAGE_KEY = 'hc_contact_inquiries_v1';

export const ContactUsPage: React.FC = () => {
  const { dict, navigate } = useMarketplace();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<StoredContactSubmission | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg(dict.contactErrorRequired);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(dict.contactErrorEmail);
      return;
    }

    setErrorMsg(null);
    const entry: StoredContactSubmission = {
      id: `INQ-${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      company: company.trim(),
      subject: trimmedSubject || dict.contactDefaultSubject,
      message: trimmedMessage,
      createdAt: new Date().toISOString(),
    };

    try {
      const existingRaw = localStorage.getItem(CONTACT_STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as StoredContactSubmission[]) : [];
      localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify([entry, ...existing].slice(0, 20)));
    } catch {
      // Ignore private browsing quota errors
    }

    setSubmittedRecord(entry);
    setName('');
    setEmail('');
    setCompany('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="space-y-3 border-b border-[#E5E7EB] pb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B2F]">
          {dict.contactEyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1F1A17]">
          {dict.contactTitle}
        </h1>
        <p className="text-base text-[#52525B] max-w-2xl leading-relaxed">
          {dict.contactSubtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Direct Contact Channels Card */}
        <aside className="lg:col-span-5 bg-[#F8F7F4] text-[#18181B] border border-[#E6E0D6] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
              {dict.contactChannelsHeading}
            </h2>
            <p className="text-sm text-[#52525B] leading-relaxed">
              {dict.directChannelsDesc}
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <a
              href="mailto:mohamedelgoumi60@gmail.com"
              className="flex items-start gap-3 p-3.5 rounded-lg bg-white border border-[#E5E7EB] hover:border-[#9A6B2F] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs text-[#52525B]">{dict.emailAddressLabel}</p>
                <p dir="ltr" className="font-medium text-[#18181B] truncate">
                  mohamedelgoumi60@gmail.com
                </p>
              </div>
            </a>

            <a
              href="tel:+212714640107"
              className="flex items-start gap-3 p-3.5 rounded-lg bg-white border border-[#E5E7EB] hover:border-[#9A6B2F] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs text-[#52525B]">{dict.contactPhoneLabel}</p>
                <p dir="ltr" className="font-mono-tabular font-medium text-[#18181B]">
                  +212714640107
                </p>
              </div>
            </a>

            <a
              href="https://wa.me/212714640107"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-3.5 rounded-lg bg-[#ECFDF5] border border-[#25D366]/50 hover:border-[#15803D] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[#166534]">{dict.chatOnWhatsApp}</p>
                <p dir="ltr" className="font-mono-tabular font-semibold text-[#14532D]">
                  +212 714 640 107
                </p>
              </div>
            </a>

            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-white border border-[#E5E7EB]">
              <MapPin className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs text-[#52525B]">{dict.contactOfficeLabel}</p>
                <p className="text-xs text-[#18181B] leading-relaxed">{dict.contactHoursNote}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E6E0D6] flex flex-wrap gap-4 text-xs text-[#9A6B2F] font-medium">
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                navigate('privacy-policy');
              }}
              className="hover:underline"
            >
              {dict.footerPrivacyLink}
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                navigate('terms');
              }}
              className="hover:underline"
            >
              {dict.footerTermsLink}
            </a>
            <a
              href="/disclaimer"
              onClick={(e) => {
                e.preventDefault();
                navigate('disclaimer');
              }}
              className="hover:underline"
            >
              {dict.footerDisclaimerLink}
            </a>
          </div>
        </aside>

        {/* Validated Working UI Contact Form */}
        <section className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-xl p-6 sm:p-8 space-y-6 shadow-2xs">
          <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
            {dict.contactFormHeading}
          </h2>

          {submittedRecord && (
            <div
              role="status"
              className="p-4 rounded-xl bg-[#ECFDF5] border border-[#15803D]/30 text-sm text-[#14532D] space-y-1.5"
            >
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{dict.contactSuccessTitle}</span>
              </div>
              <p className="text-xs leading-relaxed">
                {dict.contactSuccessMsg} ({submittedRecord.id})
              </p>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#DC2626]/40 text-xs text-[#991B1B] flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-full-name"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  {dict.contactNameLabel} *
                </label>
                <input
                  id="contact-full-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={dict.contactNamePlaceholder}
                  className="w-full px-3.5 py-2.5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-sm text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  {dict.emailAddressLabel} *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={dict.emailPlaceholder}
                  className="w-full px-3.5 py-2.5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-sm text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-company"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  {dict.contactCompanyLabel}
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={dict.rfqCompanyPlaceholder}
                  className="w-full px-3.5 py-2.5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-sm text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  {dict.contactSubjectLabel}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={dict.contactSubjectPlaceholder}
                  className="w-full px-3.5 py-2.5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-sm text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#18181B]"
              >
                {dict.contactMessageLabel} *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={dict.contactMessagePlaceholder}
                className="w-full px-3.5 py-2.5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-sm text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#18181B] text-white text-sm font-semibold rounded-lg hover:bg-[#27272A] transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{dict.contactSendBtn}</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

interface LegalDocumentViewProps {
  pageKey: LegalPageKey;
}

export const LegalDocumentView: React.FC<LegalDocumentViewProps> = ({ pageKey }) => {
  const { locale, dict, navigate, reopenCookieBanner } = useMarketplace();
  const doc = LEGAL_DOCUMENTS[pageKey][locale] ?? LEGAL_DOCUMENTS[pageKey].en;

  const navItems: { key: LegalPageKey | 'contact' | 'blog'; label: string; href: string }[] = [
    { key: 'about', label: dict.footerAboutLink, href: '/about' },
    { key: 'contact', label: dict.footerContactLink, href: '/contact' },
    { key: 'privacy-policy', label: dict.footerPrivacyLink, href: '/privacy-policy' },
    { key: 'terms', label: dict.footerTermsLink, href: '/terms' },
    { key: 'disclaimer', label: dict.footerDisclaimerLink, href: '/disclaimer' },
    { key: 'blog', label: dict.footerBlogLink, href: '/blog' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <header className="space-y-3 border-b border-[#E5E7EB] pb-7">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B2F]">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>{doc.eyebrow}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1F1A17]">
          {doc.title}
        </h1>
        <p className="text-base text-[#52525B] leading-relaxed max-w-3xl">
          {doc.subtitle}
        </p>
        <p className="text-xs text-[#52525B]">{doc.lastUpdatedLabel}</p>
      </header>

      {/* Horizontal Trust Navigation Tabs */}
      <nav aria-label={dict.footerLegalColTitle} className="flex flex-wrap gap-2">
        {navItems.map((item) => {
          const isActive = item.key === pageKey;
          return (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.key);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[#18181B] text-white'
                  : 'bg-[#F8F7F4] border border-[#E5E7EB] text-[#52525B] hover:bg-[#EFECE6]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <article className="bg-white border border-[#E5E7EB] rounded-xl p-6 sm:p-10 space-y-8 shadow-2xs">
        {doc.sections.map((section) => (
          <section key={section.heading} className="space-y-3.5 max-w-[74ch]">
            <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-[15px] leading-[1.7] text-[#3F3F46]"
              >
                {p}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-2 pt-1 text-sm text-[#52525B]">
                {section.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {section.links && section.links.length > 0 && (
              <ul className="space-y-2 pt-1">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9A6B2F] hover:underline"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('contact');
              }}
              className="px-4 py-2 rounded-lg bg-[#18181B] text-white text-xs font-semibold hover:bg-[#27272A] transition-colors"
            >
              {dict.footerContactLink}
            </a>
            {pageKey === 'privacy-policy' && (
              <button
                type="button"
                onClick={reopenCookieBanner}
                className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-xs font-semibold text-[#18181B] hover:bg-[#F8F7F4] transition-colors"
              >
                {dict.footerCookieSettings}
              </button>
            )}
          </div>

          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              navigate('blog', { blogSlug: null });
            }}
            className="text-xs font-semibold text-[#9A6B2F] hover:underline"
          >
            {dict.blogTitle}
          </a>
        </div>
      </article>
    </div>
  );
};
