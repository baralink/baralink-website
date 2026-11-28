'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n/I18nProvider';
import { Phone } from '@/components/ui/Phone';
import type { ScreenKey } from '@/lib/screens';
import { cn } from '@/lib/utils';

/** The real screen that matches each step, in order. */
const STEP_SCREENS: ScreenKey[] = ['home', 'quote', 'chat', 'myJobs'];

/**
 * A product tour: the steps scroll normally while, on large screens, one phone stays in view and
 * shows the real screen of the step being read. Nothing moves on its own; on phones each step
 * simply carries its own screen.
 */
export function HowItWorks() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const steps = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const elements = steps.current.filter(Boolean) as HTMLLIElement[];
    if (!elements.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: '-48% 0px -48% 0px' },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    steps.current[index]?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    setActive(index);
  };

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="border-y border-line bg-surface">
      <div className="shell section">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div data-rise>
            <span className="kicker">{t.how.label}</span>
            <h2 id="how-title" className="t-h2 max-w-[17ch]">
              {t.how.heading}
            </h2>
          </div>
          <p className="t-sub max-w-[44ch] lg:pb-1.5" data-rise>
            {t.how.intro}
          </p>
        </div>

        <div className="mt-14 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-24">
          <div className="relative">
          {/* progress rail */}
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[19px] hidden w-px bg-line lg:block" />
          <ol className="relative grid gap-16 lg:gap-0">
            {t.how.steps.map((step, index) => {
              const screen = STEP_SCREENS[index] ?? 'home';
              const on = active === index;
              return (
                <li
                  key={step.title}
                  ref={(element) => {
                    steps.current[index] = element;
                  }}
                  data-step={index}
                  className="relative lg:flex lg:min-h-[62vh] lg:items-center"
                >
                  <div
                    className={cn(
                      'group/step grid grid-cols-[40px_minmax(0,1fr)] gap-5 lg:gap-7',
                      // inactive steps step back in colour, never below readable contrast
                      on ? '' : 'lg:[&_h3]:text-ink-mute lg:[&_p]:text-ink-mute',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-semibold tabular-nums transition-colors duration-300',
                        on ? 'bg-primary text-white shadow-[0_6px_16px_-6px_rgb(26_26_230/60%)]' : 'bg-white text-ink ring-1 ring-line',
                      )}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 pt-1">
                      <h3 className="text-[24px] leading-[1.2] font-semibold tracking-[-0.03em] transition-colors duration-300 lg:text-[30px]">{step.title}</h3>
                      <p className="mt-3 max-w-[40ch] text-[17px] leading-[1.65] text-ink-soft transition-colors duration-300 lg:text-[18px]">{step.body}</p>
                    </div>
                  </div>

                  {/* phones and tablets: each step shows its own screen */}
                  <div className="mt-8 overflow-hidden rounded-[28px] bg-[radial-gradient(90%_70%_at_50%_0%,#ffffff_0%,#e9ecfd_100%)] px-6 pt-8 ring-1 ring-line lg:hidden">
                    <Phone
                      screen={screen}
                      alt={t.screens[screen]}
                      sizes="(min-width: 640px) 300px, 64vw"
                      className="mx-auto -mb-[38%] w-[68%] max-w-[300px]"
                    />
                  </div>
                </li>
              );
            })}
          </ol>
          </div>

          {/* large screens: one phone that follows the reader */}
          <div className="hidden lg:block">
            <div className="sticky top-[88px] flex h-[calc(100vh-112px)] max-h-[760px] min-h-[600px] items-center">
              <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-[radial-gradient(80%_60%_at_50%_0%,#ffffff_0%,#e9ecfd_100%)] ring-1 ring-line">
                {STEP_SCREENS.map((screen, index) => (
                  <Phone
                    key={screen}
                    screen={screen}
                    alt={active === index ? t.screens[screen] : ''}
                    sizes="320px"
                    className={cn(
                      'absolute top-[9%] left-1/2 w-[min(320px,52%)] -translate-x-1/2 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                      active === index ? 'translate-y-0 opacity-100' : index < active ? '-translate-y-6 opacity-0' : 'translate-y-6 opacity-0',
                    )}
                    style={{ zIndex: active === index ? 2 : 1 }}
                  />
                ))}

                <div
                  className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/85 p-1 shadow-[var(--shadow-card)] backdrop-blur"
                  role="group"
                  aria-label={t.how.label}
                >
                  {t.how.steps.map((step, index) => (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => goTo(index)}
                      aria-pressed={active === index}
                      aria-label={`${String(index + 1).padStart(2, '0')} – ${step.title}`}
                      className={cn(
                        'h-9 min-w-9 rounded-full px-3 text-[13px] font-semibold tabular-nums transition-colors duration-200',
                        active === index ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink',
                      )}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
