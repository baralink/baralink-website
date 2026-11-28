'use client';

import Image from 'next/image';
import { useI18n } from '@/lib/i18n/I18nProvider';

/** The category icons used inside the app, in the order of `t.services`. */
const serviceIcons = [
  'plumber',
  'electrician',
  'cleaning',
  'painting',
  'carpenter',
  'air-conditioning',
  'mechanic',
  'moving',
] as const;

export function Services() {
  const { t } = useI18n();

  return (
    <section id="services" aria-labelledby="services-title" className="bg-white">
      <div className="shell section">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-16">
          <div data-rise>
            <span className="kicker">{t.sections.servicesEyebrow}</span>
            <h2 id="services-title" className="t-h2 max-w-[16ch]">
              {t.sections.servicesTitle}
            </h2>
          </div>
          <p className="t-sub max-w-[34ch] md:pb-1.5 md:text-right" data-rise>
            {t.sections.servicesMore}
          </p>
        </div>

        <ul
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-line ring-1 ring-line md:mt-14 md:grid-cols-4"
          role="list"
          data-rise
        >
          {t.services.map((name, index) => {
            const icon = serviceIcons[index];
            return (
              <li
                key={name}
                className="group relative flex min-h-[168px] flex-col justify-between gap-6 bg-white p-5 transition-colors duration-200 hover:bg-surface sm:min-h-[200px] lg:p-7"
              >
                <div className="flex items-start justify-between">
                  {icon && (
                    <Image
                      src={`/assets/baralink-category-icons/${icon}.png`}
                      alt=""
                      width={256}
                      height={256}
                      sizes="72px"
                      className="h-14 w-14 object-contain transition-transform duration-300 ease-out group-hover:-translate-y-0.5 sm:h-[72px] sm:w-[72px]"
                    />
                  )}
                  <span aria-hidden="true" className="text-[12px] font-medium text-ink-mute tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <span className="text-[17px] leading-tight font-semibold tracking-[-0.02em] md:text-[16px] lg:text-[19px]">{name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
