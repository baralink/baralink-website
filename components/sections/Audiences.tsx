'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import { useI18n } from '@/lib/i18n/I18nProvider';
import { Excerpt, Phone } from '@/components/ui/Phone';

function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="checks mt-8">
      {items.map((item) => (
        <li key={item}>
          <span className="checks__mark" aria-hidden="true">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Clients, then workers: two full sections, each with the real screens of its side of the app. */
export function Audiences() {
  const { t, href } = useI18n();
  const clients = t.forEveryone.clients;
  const workers = t.forEveryone.workers;

  return (
    <>
      <section id="for-clients" aria-labelledby="for-clients-title" className="overflow-hidden bg-white">
        <div className="shell section grid items-center gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-20">
          <div className="min-w-0" data-rise>
            <span className="kicker">{t.forEveryone.tabClients}</span>
            <h2 id="for-clients-title" className="t-h2 max-w-[14ch]">
              {clients.title}
            </h2>
            <p className="t-sub mt-6 max-w-[46ch]">{clients.body}</p>
            <Points items={clients.points} />
            <a
              href={`${href('/')}#download`}
              data-analytics="download_click"
              data-store="any"
              data-placement="for_clients"
              className="btn btn--primary mt-10"
            >
              {t.audiences.clientsButton}
              <ArrowUpRight className="btn__arrow h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none" data-rise>
            <div className="relative aspect-[1/0.98] overflow-hidden rounded-[28px] bg-[radial-gradient(90%_70%_at_30%_0%,#ffffff_0%,#e9ecfd_100%)] ring-1 ring-line sm:rounded-[36px]">
              <Phone
                screen="job"
                alt={t.screens.job}
                sizes="(min-width: 1024px) 280px, 46vw"
                className="absolute top-[8%] left-[8%] w-[45%]"
              />
              <Phone
                screen="visit"
                alt={t.screens.visit}
                sizes="(min-width: 1024px) 280px, 46vw"
                className="absolute top-[20%] right-[8%] w-[45%]"
              />
            </div>
            <Excerpt
              name="chatThread"
              alt={t.screens.chatThread}
              sizes="(min-width: 1024px) 320px, 60vw"
              className="excerpt--chat absolute right-[-2%] bottom-[-6%] w-[58%] max-w-[340px] sm:right-[-4%]"
            />
          </div>
        </div>
      </section>

      <section
        id="for-workers"
        aria-labelledby="for-workers-title"
        className="on-night on-cobalt relative isolate overflow-hidden bg-night text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_20%_40%,rgb(26_26_230/45%)_0%,rgb(26_26_230/0)_70%)]"
        />
        <div className="shell section grid items-center gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-20">
          <div className="relative order-2 mx-auto w-full max-w-[600px] lg:order-1 lg:max-w-none" data-rise>
            <div className="relative aspect-[1/0.98] overflow-hidden rounded-[28px] bg-[radial-gradient(90%_70%_at_50%_0%,#1e2a66_0%,#0f1740_100%)] ring-1 ring-white/10 sm:rounded-[36px]">
              <Phone
                screen="applications"
                alt={t.screens.applications}
                sizes="(min-width: 1024px) 280px, 46vw"
                className="absolute top-[8%] left-[8%] w-[45%]"
              />
              <Phone
                screen="workerJob"
                alt={t.screens.workerJob}
                sizes="(min-width: 1024px) 280px, 46vw"
                className="absolute top-[20%] right-[8%] w-[45%]"
              />
            </div>
          </div>

          <div className="order-1 min-w-0 lg:order-2" data-rise>
            <span className="kicker">{t.forEveryone.tabWorkers}</span>
            <h2 id="for-workers-title" className="t-h2 max-w-[14ch] text-white">
              {workers.title}
            </h2>
            <p className="t-sub mt-6 max-w-[46ch] !text-white/70">{workers.body}</p>
            <Points items={workers.points} />
            <a
              href={`${href('/')}#download`}
              data-analytics="download_click"
              data-store="any"
              data-placement="for_workers"
              className="btn btn--accent mt-10"
            >
              {t.audiences.workersButton}
              <ArrowUpRight className="btn__arrow h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
