'use client';

import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useI18n } from '@/lib/i18n/I18nProvider';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { Excerpt, Phone } from '@/components/ui/Phone';
import { AppIcon } from '@/components/ui/AppIcon';

const enterDelay = (ms: number) => ({ '--enter-delay': `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  const { t, href } = useI18n();
  const onHome = (anchor: string) => `${href('/')}${anchor}`;

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* one soft cobalt wash behind the top of the page */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(60%_70%_at_78%_0%,#e8ebff_0%,rgb(232_235_255/0)_70%)]"
      />

      {/* phones: promise, actions, product, then the stores; large screens: text left, product right */}
      <div className="shell grid gap-y-10 pt-10 pb-14 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:grid-rows-[auto_auto] lg:gap-x-10 lg:gap-y-10 lg:pt-20 lg:pb-20 xl:gap-x-16">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
          <h1 id="hero-title" className="enter max-w-[18ch] text-[clamp(2.25rem,4.4vw,3.875rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-ink" style={enterDelay(0)}>
            {t.hero.titleLine1} <span className="block text-primary">{t.hero.titleLine2}</span>
          </h1>

          <p className="t-sub enter mt-5 max-w-[46ch] lg:mt-6" style={enterDelay(80)}>
            {t.hero.description}
          </p>

          <div className="enter mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 lg:mt-9" style={enterDelay(180)}>
            <a
              href={onHome('#download')}
              data-analytics="download_click"
              data-store="any"
              data-placement="hero"
              className="btn btn--primary !min-h-[52px] !px-7 !text-[16px]"
            >
              {t.hero.download}
              <ArrowUpRight className="btn__arrow h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a href={onHome('#how-it-works')} className="link-arrow">
              {t.hero.howItWorks}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* the product: the real home screen in front, the real chat behind, a real quote floating */}
        <div className="relative mx-auto w-full max-w-[600px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center">
          <div
            className="relative aspect-[1/1.02] overflow-hidden rounded-[28px] bg-[radial-gradient(110%_75%_at_50%_0%,#4d4dff_0%,#1a1ae6_48%,#1111a8_100%)] shadow-[0_40px_80px_-32px_rgb(26_26_230/55%)] sm:rounded-[36px]"
            style={enterDelay(100)}
          >
            {/* two fine rings that echo the pin of the logo */}
            <svg
              aria-hidden="true"
              className="absolute top-[38%] left-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 text-white"
              viewBox="0 0 200 200"
              fill="none"
            >
              <circle cx="100" cy="100" r="62" stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.3" />
              <circle cx="100" cy="100" r="88" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.3" />
            </svg>

            <Phone
              screen="chat"
              alt=""
              eager
              sizes="(min-width: 1280px) 270px, (min-width: 1024px) 21vw, 42vw"
              className="enter absolute top-[15%] left-[6%] w-[44%]"
              style={enterDelay(260)}
            />
            <Phone
              screen="home"
              alt={t.screens.home}
              priority
              sizes="(min-width: 1280px) 340px, (min-width: 1024px) 27vw, 54vw"
              className="absolute top-[8%] right-[9%] w-[54%]"
              style={enterDelay(180)}
            />
          </div>

          <Excerpt
            name="quoteCard"
            alt={t.screens.quoteCard}
            sizes="(min-width: 1024px) 300px, 52vw"
            className="excerpt--quote enter absolute bottom-[-7%] left-[-2%] w-[50%] max-w-[300px] sm:left-[-4%] lg:bottom-[-6%] lg:left-[-8%] lg:w-[46%]"
            style={enterDelay(420)}
          />
        </div>

        <div className="enter mt-4 flex min-w-0 flex-wrap items-center gap-x-5 gap-y-4 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-start" style={enterDelay(240)}>
          <div className="flex items-center gap-3">
            <AppIcon size={44} alt="" eager />
            <p className="flex flex-col text-[14px] leading-tight">
              <span className="font-semibold tracking-[-0.01em] text-ink">BaraLink</span>
              <span className="text-ink-mute">{t.hero.stores}</span>
            </p>
          </div>
          <StoreBadges placement="hero" size="sm" playAlt={t.stores.play} appStoreAlt={t.stores.appStore} />
        </div>
      </div>

      <div className="shell">
        <ul className="grid border-y border-line lg:grid-cols-3">
          {t.hero.trust.map((item, index) => (
            <li
              key={item}
              className="flex items-center gap-3 py-5 text-[15px] font-medium tracking-[-0.01em] text-ink lg:px-6 lg:first:pl-0 [&+li]:border-t [&+li]:border-line lg:[&+li]:border-t-0 lg:[&+li]:border-l"
              data-rise
              style={{ '--rise-delay': `${index * 70}ms` } as React.CSSProperties}
            >
              <span className="checks__mark" aria-hidden="true">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
