import { useState, type FormEvent } from 'react';
import { Check, Copy, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormFields,
  type ProfileImageFocus,
  type ProfileImageZoom,
} from '../utils/portfolioLogic';

interface ContactSectionProps {
  profileImageSrc?: string;
  profileFocus?: ProfileImageFocus;
  profileZoom?: ProfileImageZoom;
}

const GITHUB_PROFILE_URL = 'https://github.com/santhosh-1o';

const INITIAL_FIELDS: ContactFormFields = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function ContactSection(_props: ContactSectionProps) {
  const [fields, setFields] = useState<ContactFormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormFields, string>>
  >({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    const email = PERSONAL_INFO.email;
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(fields);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const mailtoHref = buildMailtoHref(PERSONAL_INFO.email, fields);
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFieldChange = (
    key: keyof ContactFormFields,
    value: string
  ) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const inputClassName =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-[#080B14] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-500 dark:focus:bg-[#080B14] dark:focus:ring-violet-500/25';

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24"
    >
      {/* Top Heading Block Above Both Cards */}
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-indigo-600 dark:text-violet-400">
          Contact
        </p>
        <h2
          className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Let&apos;s Build Something Together.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          I&apos;m always interested in connecting with developers, recruiters,
          and teams working on meaningful technology.
        </p>
      </div>

      {/* Two-Column Contact Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Card: Direct Contact */}
        <div
          data-testid="direct-contact-card"
          className="flex min-w-0 flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/5 dark:border-white/[0.08] dark:bg-[#0D101D]/95 dark:shadow-none sm:p-8 lg:col-span-5"
        >
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Direct Contact
            </h3>

            <div className="mt-6 space-y-5">
              {/* Email */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-violet-500/20 dark:bg-violet-500/15 dark:text-violet-400">
                    <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="mt-0.5 block truncate text-sm font-medium text-slate-900 transition-colors hover:text-indigo-600 dark:text-slate-100 dark:hover:text-violet-400"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    copiedEmail ? 'Email address copied' : 'Copy email address'
                  }
                  title={copiedEmail ? 'Copied!' : 'Copy email'}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400 dark:hover:border-violet-500/40 dark:hover:bg-violet-500/15 dark:hover:text-white cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check
                      className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-violet-500/20 dark:bg-violet-500/15 dark:text-violet-400">
                  <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Phone
                  </p>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                    className="mt-0.5 block font-mono-tabular text-sm font-medium text-slate-900 transition-colors hover:text-indigo-600 dark:text-slate-100 dark:hover:text-violet-400"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-violet-500/20 dark:bg-violet-500/15 dark:text-violet-400">
                  <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Thin Divider + Social Buttons */}
          <div className="mt-8 border-t border-slate-200/90 pt-6 dark:border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-fit items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-200 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-100 dark:hover:border-violet-500/40 dark:hover:bg-violet-500/15 dark:hover:text-white"
              >
                <Linkedin
                  className="h-4 w-4 shrink-0 text-indigo-600 dark:text-violet-400"
                  aria-hidden="true"
                />
                <span>LinkedIn</span>
              </a>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-fit items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-200 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-100 dark:hover:border-violet-500/40 dark:hover:bg-violet-500/15 dark:hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 shrink-0 text-indigo-600 dark:text-violet-400" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Card: Contact Form */}
        <div
          data-testid="contact-form-card"
          className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/5 dark:border-white/[0.08] dark:bg-[#0D101D]/95 dark:shadow-none sm:p-8 lg:col-span-7"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={fields.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  className={inputClassName}
                />
                {errors.name && (
                  <p
                    id="error-name"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={fields.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  className={inputClassName}
                />
                {errors.email && (
                  <p
                    id="error-email"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={fields.subject}
                onChange={(e) => handleFieldChange('subject', e.target.value)}
                placeholder="Opportunity, collaboration, or question"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                className={inputClassName}
              />
              {errors.subject && (
                <p
                  id="error-subject"
                  className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                >
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={fields.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                placeholder="Write your message here..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                className={`${inputClassName} resize-y`}
              />
              {errors.message && (
                <p
                  id="error-message"
                  className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col items-start gap-4 pt-2">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Opens your default email client addressed to{' '}
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {PERSONAL_INFO.email}
                </span>
                .
              </p>

              <button
                type="submit"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all duration-200 hover:from-indigo-500 hover:to-violet-500 hover:shadow-md hover:shadow-indigo-600/25 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-violet-400 dark:focus-visible:ring-offset-[#0D101D] cursor-pointer"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                Compose Email
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
