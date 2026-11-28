'use client';

import { ArrowRight, MessageCircle, Phone as PhoneIcon } from 'lucide-react';
import { useI18n } from '@/lib/i18n/I18nProvider';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { Phone } from '@/components/ui/Phone';
import { AppIcon } from '@/components/ui/AppIcon';
import { PHONES, WHATSAPP_PHONE, telHref, whatsappHref } from '@/lib/contact';

export function FinalCta() {
  const { t, href } = useI18n();

  return (
    <section id="download" aria-labelledby="download-title" className="on-cobalt bg-white">
      <div className="shell pt-6 pb-16 sm:pb-24">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-[radial-gradient(90%_70%_at_50%_0%,#4d4dff_0%,#1a1ae6_45%,#0f0f9c_100%)] text-white sm:rounded-[44px]">
          <svg
            aria-hidden="true"
            className="absolute top-full left-1/2 -z-10 h-[220%] w-[160%] -translate-x-1/2 -translate-y-1/2 text-white"
            viewBox="0 0 200 200"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
          >
            <circle cx="100" cy="100" r="40" stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.25" />
            <circle cx="100" cy="100" r="62" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.25" />
            <circle cx="100" cy="100" r="86" stroke="currentColor" strokeOpacity="0.07" strokeWidth="0.25" />
          </svg>

          <div className="relative mx-auto max-w-[760px] px-6 pt-16 text-center sm:pt-24" data-rise>
            <AppIcon
              size={88}
              alt=""
              className="mx-auto mb-8 shadow-[0_0_0_1px_rgb(255_255_255/25%),0_24px_48px_-12px_rgb(5_5_60/60%)]"
            />
            <h2
              id="download-title"
              className="mx-auto max-w-[14ch] text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1] font-semibold tracking-[-0.05em] text-white"
            >
              {t.final.title}
            </h2>
            <p className="mx-auto mt-6 max-w-[44ch] text-[18px] leading-[1.6] text-white/80">{t.final.body}</p>

            <div className="mt-10">
              <StoreBadges
                placement="final"
                align="center"
                playAlt={t.stores.play}
                appStoreAlt={t.stores.appStore}
                soon={t.stores.soon}
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={telHref(PHONES[0])} data-analytics="contact_click" data-method="phone" className="btn btn--accent">
                <PhoneIcon className="h-4 w-4" aria-hidden="true" />
                {t.callUs}
              </a>
              <a
                href={whatsappHref(WHATSAPP_PHONE)}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics="contact_click"
                data-method="whatsapp"
                className="btn btn--glass"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t.call.whatsapp}
              </a>
            </div>

            <p className="mx-auto mt-8 max-w-[52ch] text-[14px] leading-[1.6] text-white/65">
              {t.stores.help}{' '}
              <a
                href={`${href('/')}#faq`}
                className="inline-flex items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {t.nav.faq}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </p>
          </div>

          {/* three real screens rising out of the panel */}
          <div className="relative mx-auto mt-14 h-[clamp(240px,46vw,470px)] max-w-[920px] sm:mt-16" aria-hidden="true">
            <Phone
              screen="applications"
              alt=""
              sizes="(min-width: 1024px) 250px, 34vw"
              className="absolute top-[22%] left-[-4%] w-[38%] sm:left-[4%] sm:w-[28%]"
            />
            <Phone
              screen="job"
              alt=""
              sizes="(min-width: 1024px) 250px, 34vw"
              className="absolute top-[22%] right-[-4%] w-[38%] sm:right-[4%] sm:w-[28%]"
            />
            <Phone
              screen="home"
              alt=""
              sizes="(min-width: 1024px) 310px, 44vw"
              className="absolute top-0 left-1/2 z-10 w-[46%] -translate-x-1/2 sm:w-[34%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
