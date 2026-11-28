'use client';

import Image from 'next/image';
import { useI18n } from '@/lib/i18n/I18nProvider';
import { riseDelay } from '@/lib/utils';

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" aria-labelledby="about-title" className="bg-white">
      <div className="shell section">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
          <div className="min-w-0">
            <span className="kicker" data-rise>
              {t.about.eyebrow}
            </span>
            <h2 id="about-title" className="t-h2 max-w-[15ch]" data-rise>
              {t.about.headline}
            </h2>
            <p
              className="mt-7 max-w-[34ch] text-[22px] leading-[1.45] font-medium tracking-[-0.02em] text-ink sm:text-[26px]"
              data-rise
              style={riseDelay(70)}
            >
              {t.about.body}
            </p>

            <p className="mt-14 text-[14px] font-medium text-ink-mute" data-rise>
              {t.about.context}
            </p>
            <dl className="mt-4 grid grid-cols-3 overflow-hidden rounded-[20px] ring-1 ring-line">
              {t.about.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse justify-end gap-2 p-4 sm:p-6 [&+div]:border-l [&+div]:border-line"
                  data-rise
                  style={riseDelay(index * 70)}
                >
                  <dt className="text-[13px] leading-snug text-ink-soft sm:text-[14px]">{stat.label}</dt>
                  <dd className="text-[28px] leading-none font-semibold tracking-[-0.035em] tabular-nums sm:text-[40px]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="relative aspect-[4/5] w-full max-w-[480px] justify-self-center overflow-hidden rounded-[28px] ring-1 ring-line lg:justify-self-end"
            data-rise
          >
            <Image
              src="/logos/hero2.png"
              alt={t.about.photoAlt}
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover object-[71%_center]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
