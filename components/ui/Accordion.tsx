'use client';

import { Plus } from 'lucide-react';

/**
 * Answers that open in place, built on <details>: keyboard and screen-reader support come
 * from the browser, and every answer stays in the page for search engines.
 */
export function Accordion({
  items,
  className = '',
}: {
  items: ReadonlyArray<{ q: string; a: string }>;
  className?: string;
}) {
  return (
    <ul className={`border-t border-line ${className}`}>
      {items.map((item) => (
        <li key={item.q} className="border-b border-line">
          <details className="group">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 transition-colors duration-200 hover:text-primary">
              <h3 className="max-w-[46ch] text-[18px] leading-snug font-semibold tracking-[-0.02em] sm:text-[20px]">
                {item.q}
              </h3>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 ring-line transition-[transform,background-color,color] duration-200 group-open:rotate-45 group-open:bg-ink group-open:text-white group-open:ring-ink"
              >
                <Plus className="h-4 w-4" />
              </span>
            </summary>
            <p className="max-w-[62ch] pr-14 pb-7 text-[17px] leading-[1.7] text-ink-soft">{item.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
