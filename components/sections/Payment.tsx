'use client';

import { Info } from 'lucide-react';
import { useI18n } from '@/lib/i18n/I18nProvider';
import { Excerpt, Phone } from '@/components/ui/Phone';

export function Payment() {
  const { t } = useI18n();
  const steps = t.payment.steps;

  return (
    <section id="payment" aria-labelledby="payment-title" className="overflow-hidden border-b border-line bg-surface">
      <div className="shell section">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div data-rise>
            <span className="kicker">{t.payment.label}</span>
            <h2 id="payment-title" className="t-h2 max-w-[15ch]">
              {t.payment.heading}
            </h2>
          </div>
          <p className="t-sub max-w-[46ch] lg:pb-1.5" data-rise>
            {t.payment.intro}
          </p>
        </div>

        <div className="mt-14 grid items-center gap-14 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="min-w-0">
            <div className="relative">
            <span aria-hidden="true" className="absolute top-5 bottom-5 left-[19px] w-px bg-linear-to-b from-primary via-primary/40 to-accent" />
            <ol className="relative grid gap-9" role="list">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-5"
                  data-rise
                  style={{ '--rise-delay': `${index * 90}ms` } as React.CSSProperties}
                >
                  <span
                    aria-hidden="true"
                    className={
                      index === steps.length - 1
                        ? 'relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-[14px] font-semibold text-ink tabular-nums'
                        : 'relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-[14px] font-semibold text-white tabular-nums'
                    }
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 pt-1.5">
                    <h3 className="text-[20px] leading-snug font-semibold tracking-[-0.025em] sm:text-[22px]">{step.title}</h3>
                    <p className="mt-2 max-w-[48ch] text-[16px] leading-[1.65] text-ink-soft">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            </div>

            <p className="mt-10 flex gap-3 rounded-2xl bg-white p-5 text-[14px] leading-[1.65] text-ink-soft shadow-[var(--shadow-card)]" data-rise>
              <Info className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary" aria-hidden="true" />
              <span>{t.payment.dispute}</span>
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none" data-rise>
            <div className="relative aspect-[1/1.02] overflow-hidden rounded-[28px] bg-[radial-gradient(110%_75%_at_50%_0%,#4d4dff_0%,#1a1ae6_48%,#1111a8_100%)] sm:rounded-[36px]">
              <Phone
                screen="quote"
                alt={t.screens.quote}
                sizes="(min-width: 1024px) 300px, 56vw"
                className="absolute top-[9%] left-1/2 w-[56%] -translate-x-1/2"
              />
            </div>
            <Excerpt
              name="mobileMoney"
              alt={t.screens.mobileMoney}
              sizes="(min-width: 1024px) 240px, 44vw"
              className="excerpt--momo absolute bottom-[8%] left-[-3%] w-[44%] max-w-[250px] sm:left-[-6%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
