'use client';

import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useI18n } from '@/lib/i18n/I18nProvider';
import { PHONES, SUPPORT_EMAIL, WHATSAPP_PHONE, telHref, whatsappHref } from '@/lib/contact';
import { ContactForm } from './ContactForm';

/** One line of the contact list: a small icon, a label and the value(s). */
function Channel({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="grid grid-cols-[20px_minmax(0,1fr)] gap-4 px-5 py-5 sm:px-6 [&+li]:border-t [&+li]:border-line">
      <Icon className="mt-0.5 h-5 w-5 text-ink-mute" strokeWidth={1.75} aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-[13px] font-medium text-ink-mute">{label}</p>
        <div className="mt-1 grid justify-items-start gap-0.5">{children}</div>
      </div>
    </li>
  );
}

const valueLink =
  'group inline-flex items-center gap-1.5 text-[17px] font-semibold tracking-[-0.01em] text-ink transition-colors duration-200 hover:text-primary';

export function Contact() {
  const { t } = useI18n();

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-surface">
      <div className="shell section">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div data-rise>
            <span className="kicker">{t.contact.eyebrow}</span>
            <h2 id="contact-title" className="t-h2 max-w-[14ch]">
              {t.contact.heading}
            </h2>
          </div>
          <p className="t-sub max-w-[44ch] lg:pb-1.5" data-rise>
            {t.contact.body}
          </p>
        </div>

        <div className="mt-12 grid items-start gap-6 lg:mt-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          <div className="grid gap-4" data-rise>
            {/* the quickest way in: WhatsApp */}
            <a
              href={whatsappHref(WHATSAPP_PHONE)}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="contact_click"
              data-method="whatsapp"
              className="group relative isolate overflow-hidden rounded-[24px] bg-night p-6 text-white shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_100%_0%,rgb(26_26_230/55%)_0%,rgb(26_26_230/0)_70%)]"
              />
              <span className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-white/65">
                  <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  {t.contact.whatsappLabel}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-colors duration-200 group-hover:bg-accent group-hover:text-ink">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
              <span className="mt-6 block text-[24px] font-semibold tracking-[-0.02em] sm:text-[28px]">{WHATSAPP_PHONE}</span>
              <span className="mt-1 block text-[15px] text-white/70">{t.call.whatsapp}</span>
            </a>

            <ul className="overflow-hidden rounded-[24px] bg-white shadow-[var(--shadow-card)]">
              <Channel icon={Phone} label={t.contact.phoneLabel}>
                {PHONES.map((phone) => (
                  <a key={phone} href={telHref(phone)} data-analytics="contact_click" data-method="phone" className={valueLink}>
                    {phone}
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-mute transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </Channel>
              <Channel icon={Mail} label={t.contact.emailLabel}>
                <a href={`mailto:${SUPPORT_EMAIL}`} data-analytics="contact_click" data-method="email" className={valueLink}>
                  {SUPPORT_EMAIL}
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-mute transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
              </Channel>
              <Channel icon={MapPin} label={t.contact.locationLabel}>
                {t.contact.locations.map((location) => (
                  <p key={location} className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
                    {location}
                  </p>
                ))}
              </Channel>
            </ul>
          </div>

          <div className="rounded-[24px] bg-white p-6 shadow-[var(--shadow-float)] sm:p-8 lg:p-10" data-ui data-rise>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
