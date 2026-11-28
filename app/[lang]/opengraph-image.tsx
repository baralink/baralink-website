import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { dictionaries } from '@/lib/i18n/dictionaries';
import { LOCALES, hasLocale } from '@/lib/i18n/locales';

// The card a shared link shows on WhatsApp, Facebook or LinkedIn, in the page's language.
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'BaraLink';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const meta = dictionaries[hasLocale(lang) ? lang : 'fr'].meta;
  const icon = await readFile(join(process.cwd(), 'public/assets/baralink-icons/android/android-playstore-512.png'));
  const iconSrc = `data:image/png;base64,${icon.toString('base64')}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#1a1ae6',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <img
            src={iconSrc}
            width={104}
            height={104}
            alt=""
            style={{ borderRadius: 24, boxShadow: '0 0 0 3px rgba(255,255,255,0.35)' }}
          />
          <div style={{ display: 'flex', fontSize: 56, fontWeight: 700, color: '#ffffff' }}>BaraLink</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>{meta.ogHeadline}</div>
          <div style={{ marginTop: 28, fontSize: 34, opacity: 0.85, maxWidth: 1000 }}>{meta.ogSubline}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, opacity: 0.75 }}>baralink.org · {meta.ogPlace}</div>
      </div>
    ),
    size,
  );
}
