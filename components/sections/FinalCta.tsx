'use client';

import { MessageCircle, Phone as PhoneIcon } from 'lucide-react';
import { useI18n } from '@/lib/i18n/I18nProvider';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { Phone } from '@/components/ui/Phone';
import { AppIcon } from '@/components/ui/AppIcon';
import { PHONES, WHATSAPP_PHONE, telHref, whatsappHref } from '@/lib/contact';

/** The closing download banner: message and actions on the left, real screens on the right. */
export function FinalCta() {
  const { t } = useI18n();

  return (
    <section id="download" aria-labelledby="download-title" className="on-cobalt bg-white">
      <div className="shell pt-6 pb-16 sm:pb-24">
        <div
          className="relative isolate grid overflow-hidden rounded-[28px] bg-[radial-gradient(80%_120%_at_0%_0%,#4d4dff_0%,#1a1ae6_45%,#0f0f9c_100%)] text-white lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] sm:rounded-[36px]"
          data-rise
        >
          <svg
            aria-hidden="true"
            className="absolute top-1/2 right-[-10%] -z-10 h-[260%] w-[70%] -translate-y-1/2 text-white"
            viewBox="0 0 200 200"
            fill="none"
          >
            <circle cx="100" cy="100" r="46" stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.3" />
            <circle cx="100" cy="100" r="72" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.3" />
          </svg>

          <div className="min-w-0 p-7 sm:p-10 lg:p-12">
            <div className="flex items-center gap-4">
              <AppIcon size={52} alt="" className="shadow-[0_0_0_1px_rgb(255_255_255/25%),0_12px_24px_-10px_rgb(5_5_60/60%)]" />
              <h2
                id="download-title"
                className="text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-white"
              >
                {t.final.title}
              </h2>
            </div>
            <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-white/80">{t.final.body}</p>

            <div className="mt-7">
              <StoreBadges placement="final" size="sm" playAlt={t.stores.play} appStoreAlt={t.stores.appStore} soon={t.stores.soon} />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={telHref(PHONES[0])}
                data-analytics="contact_click"
                data-method="phone"
                className="btn btn--accent !min-h-10 !px-4 !text-[14px]"
              >
                <PhoneIcon className="h-4 w-4" aria-hidden="true" />
                {t.callUs}
              </a>
              <a
                href={whatsappHref(WHATSAPP_PHONE)}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics="contact_click"
                data-method="whatsapp"
                className="btn btn--glass !min-h-10 !px-4 !text-[14px]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t.call.whatsapp}
              </a>
            </div>
          </div>

          {/* two real screens rising out of the bottom edge */}
          <div className="relative h-[230px] min-w-0 sm:h-[300px] lg:h-auto" aria-hidden="true">
            <Phone
              screen="job"
              alt=""
              sizes="(min-width: 1024px) 200px, 40vw"
              className="absolute top-[22%] left-[14%] w-[40%] max-w-[210px] sm:left-[24%] sm:w-[26%] lg:top-[18%] lg:left-[8%] lg:w-[44%]"
            />
            <Phone
              screen="home"
              alt=""
              sizes="(min-width: 1024px) 220px, 44vw"
              className="absolute top-[8%] right-[12%] z-10 w-[44%] max-w-[230px] sm:right-[24%] sm:w-[28%] lg:top-[9%] lg:right-[8%] lg:w-[48%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
