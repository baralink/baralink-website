'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu, MessageCircle, Phone } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/lib/i18n/I18nProvider';
import type { Locale } from '@/lib/i18n/locales';
import { PHONES, WHATSAPP_PHONE, telHref, whatsappHref } from '@/lib/contact';
import { Sheet } from '@/components/ui/Sheet';
import { cn } from '@/lib/utils';

const SECTIONS = ['home', 'services', 'how-it-works', 'for-clients', 'for-workers', 'about', 'faq', 'contact'];

/** The section in view, so the top navigation shows where the visitor is. */
function useActiveSection() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const elements = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return active;
}

function LanguageSwitcher({ label, className, tone = 'light' }: { label: string; className?: string; tone?: 'light' | 'dark' }) {
  const { locale, setLocale } = useI18n();
  const options: Locale[] = ['fr', 'en'];
  return (
    <div className={cn('inline-flex items-center', className)} role="group" aria-label={label}>
      {options.map((option, index) => (
        <span key={option} className="inline-flex items-center">
          {index > 0 && (
            <span aria-hidden="true" className={cn('t-small', tone === 'dark' ? 'text-white/20' : 'text-ink/20')}>
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLocale(option)}
            aria-pressed={locale === option}
            className={cn(
              't-small inline-flex min-h-10 items-center px-2 font-semibold uppercase transition-colors duration-200',
              tone === 'dark'
                ? locale === option
                  ? 'text-white'
                  : 'text-white/70 hover:text-white'
                : locale === option
                  ? 'text-ink'
                  : 'text-ink-mute hover:text-ink',
            )}
          >
            {option}
          </button>
        </span>
      ))}
    </div>
  );
}

function HeaderAction({
  href,
  label,
  placement,
  full = false,
  onClick,
}: {
  href: string;
  label: string;
  placement: 'header' | 'menu';
  full?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      data-analytics="download_click"
      data-store="any"
      data-placement={placement}
      className={cn(
        'btn',
        placement === 'menu' ? 'btn--accent' : 'btn--dark',
        placement === 'header' && '!min-h-10 !px-4 !text-[14px]',
        full && 'w-full !justify-between',
      )}
    >
      <span>{label}</span>
      <ArrowUpRight className="btn__arrow h-4 w-4" aria-hidden="true" />
    </a>
  );
}

export default function Header() {
  const { t, href } = useI18n();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [highlight, setHighlight] = useState({ left: 0, width: 0, visible: false });
  const moveHighlight = (element: HTMLElement) =>
    setHighlight({ left: element.offsetLeft, width: element.offsetWidth, visible: true });
  const active = useActiveSection();
  const isHomeRoute = pathname === '/' || pathname === '/fr' || pathname === '/en';

  // Anchors live on the home page: from another page (/privacy) they lead back to it.
  const onHome = (anchor: string) => `${href('/')}${anchor}`;
  const navigation = [
    { name: t.nav.howItWorks, id: 'how-it-works' },
    { name: t.nav.forClients, id: 'for-clients' },
    { name: t.nav.forWorkers, id: 'for-workers' },
    { name: t.nav.about, id: 'about' },
    { name: t.nav.faq, id: 'faq' },
    { name: t.nav.contact, id: 'contact' },
  ];
  const sheetNavigation = [{ name: t.nav.services, id: 'services' }, ...navigation];
  const isActive = (id: string) => isHomeRoute && active === id;

  return (
    <>
      {/* thin brand strip above the navigation: scrolls away, the navigation stays */}
      <div className="on-cobalt bg-primary text-white">
        <div className="shell flex h-9 items-center justify-center gap-6 text-[12.5px] leading-none font-medium sm:justify-between">
          <p className="flex min-w-0 items-center gap-2 truncate">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span className="truncate lg:hidden">{t.announcementShort}</span>
            <span className="hidden truncate lg:inline">{t.announcement}</span>
          </p>
          <div className="hidden shrink-0 items-center gap-5 sm:flex">
            <a
              href={telHref(PHONES[0])}
              data-analytics="contact_click"
              data-method="phone"
              className="inline-flex items-center gap-1.5 text-white/85 transition-colors duration-200 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {PHONES[0]}
            </a>
            <a
              href={whatsappHref(WHATSAPP_PHONE)}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="contact_click"
              data-method="whatsapp"
              className="inline-flex items-center gap-1.5 text-white/85 transition-colors duration-200 hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

    <div className="sticky top-0 z-50">
      <header className="border-b border-ink/[0.07] bg-white/80 text-ink backdrop-blur-xl backdrop-saturate-150 supports-[not(backdrop-filter:blur(1px))]:bg-white">
        <div className="shell">
          <div className="relative flex h-16 items-center justify-between gap-6 xl:h-[72px]">
            <Link href={onHome('#home')} className="flex shrink-0 items-center" aria-label="BaraLink">
              <Image
                src="/logos/baralink-wordmark.png"
                alt=""
                width={1200}
                height={331}
                preload
                sizes="130px"
                className="h-[26px] w-auto md:h-7"
              />
            </Link>

            <nav
              aria-label={t.nav.menu}
              onMouseLeave={() => setHighlight((current) => ({ ...current, visible: false }))}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setHighlight((current) => ({ ...current, visible: false }));
                }
              }}
              className="absolute top-1/2 left-1/2 hidden w-max -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 whitespace-nowrap xl:flex"
            >
              {/* one pill that glides to the link under the pointer or the keyboard focus */}
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute top-0 h-full rounded-full bg-ink/[0.055] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                  highlight.visible ? 'opacity-100' : 'opacity-0',
                )}
                style={{ width: highlight.width, transform: `translateX(${highlight.left}px)` }}
              />
              {navigation.map((link) => (
                <Link
                  key={link.id}
                  href={onHome(`#${link.id}`)}
                  aria-current={isActive(link.id) ? 'true' : undefined}
                  onMouseEnter={(event) => moveHighlight(event.currentTarget)}
                  onFocus={(event) => moveHighlight(event.currentTarget)}
                  className={cn(
                    'relative z-10 rounded-full px-3 py-2 text-[13.5px] leading-5 font-medium transition-colors duration-200',
                    'after:absolute after:bottom-0.5 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-primary after:transition-opacity after:duration-200',
                    isActive(link.id) ? 'text-primary after:opacity-100' : 'text-ink-soft after:opacity-0 hover:text-ink focus-visible:text-ink',
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2 md:gap-4">
              <div className="hidden md:block">
                <LanguageSwitcher label={t.nav.language} />
              </div>
              <div className="hidden sm:block">
                <HeaderAction href={onHome('#download')} label={t.nav.download} placement="header" />
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label={t.nav.menu}
                aria-haspopup="dialog"
                className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-ink/5 xl:hidden"
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <Sheet open={menuOpen} onClose={() => setMenuOpen(false)} labelledBy="site-menu-title">
        <div className="flex items-center justify-between">
          <h2 id="site-menu-title" className="t-lead font-semibold">
            {t.nav.menu}
          </h2>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-white/75 transition-colors duration-200 hover:bg-white/10 hover:text-white"
          >
            <span className="text-2xl leading-none" aria-hidden="true">
              ×
            </span>
            <span className="visually-hidden">{t.invitation.close}</span>
          </button>
        </div>

        <nav aria-label={t.nav.menu} className="mt-8 flex flex-col">
          {sheetNavigation.map((link) => (
            <Link
              key={link.id}
              href={onHome(`#${link.id}`)}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(link.id) ? 'true' : undefined}
              className={cn(
                'py-3 text-[19px] leading-6 font-medium transition-colors duration-200',
                isActive(link.id) ? 'text-white' : 'text-white/75 hover:text-white',
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="mt-6">
          <LanguageSwitcher label={t.nav.language} tone="dark" />
        </div>

        <div className="mt-6">
          <HeaderAction
            href={onHome('#download')}
            label={t.hero.download}
            placement="menu"
            full
            onClick={() => setMenuOpen(false)}
          />
        </div>

        <div className="mt-8 flex flex-col gap-2">
          {PHONES.map((phone) => (
            <a
              key={phone}
              href={telHref(phone)}
              data-analytics="contact_click"
              data-method="phone"
              className="t-ui text-white/70 transition-colors duration-200 hover:text-white"
            >
              {phone}
            </a>
          ))}
        </div>
      </Sheet>
    </div>
    </>
  );
}
