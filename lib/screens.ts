/**
 * The real App Store screenshots of the BaraLink app (1320 × 2868, iPhone 6.9"), and the
 * excerpts cut from them. Alt texts live in the dictionaries under `screens`.
 */
const BASE = '/assets/baralink-app-store-screenshots';

export const SCREENS = {
  home: `${BASE}/01-c-home.png`,
  job: `${BASE}/02-c-job.png`,
  quote: `${BASE}/03-c-applicants-quote.png`,
  visit: `${BASE}/04-c-applicants-visit.png`,
  chat: `${BASE}/05-c-chat.png`,
  applications: `${BASE}/06-w-applications.png`,
  workerJob: `${BASE}/07-w-job.png`,
  myJobs: `${BASE}/08-c-myjobs.png`,
} as const;

export type ScreenKey = keyof typeof SCREENS;

export const SCREEN_SIZE = { width: 1320, height: 2868 } as const;

export const EXCERPTS = {
  quoteCard: { src: `${BASE}/excerpts/quote-card.png`, width: 1244, height: 1200 },
  chatThread: { src: `${BASE}/excerpts/chat-thread.png`, width: 1320, height: 870 },
  mobileMoney: { src: `${BASE}/excerpts/mobile-money.png`, width: 600, height: 400 },
} as const;

export type ExcerptKey = keyof typeof EXCERPTS;
