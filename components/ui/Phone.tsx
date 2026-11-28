import Image from 'next/image';
import { EXCERPTS, SCREENS, SCREEN_SIZE, type ExcerptKey, type ScreenKey } from '@/lib/screens';
import { cn } from '@/lib/utils';

/**
 * A real app screenshot in a drawn iPhone frame. The screenshots already carry the status bar
 * and the Dynamic Island, so the frame is only the bezel. Sizes scale with the element's width
 * (container units), so one component works from a 120px thumbnail to a 360px hero.
 */
export function Phone({
  screen,
  alt,
  sizes,
  eager = false,
  priority = false,
  className,
  style,
}: {
  screen: ScreenKey;
  /** Empty string when a nearby text already says what the screen shows. */
  alt: string;
  sizes: string;
  eager?: boolean;
  /** The page's largest image (LCP): fetched before everything else. One per page. */
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={cn('device', className)} style={style}>
      <div className="device__frame">
        <div className="device__screen">
          <Image
            src={SCREENS[screen]}
            alt={alt}
            width={SCREEN_SIZE.width}
            height={SCREEN_SIZE.height}
            sizes={sizes}
            quality={90}
            loading={eager || priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
          />
        </div>
      </div>
    </div>
  );
}

/** A piece of real app UI cut from a screenshot, shown as a floating card. */
export function Excerpt({
  name,
  alt,
  sizes,
  className,
  style,
  eager = false,
}: {
  name: ExcerptKey;
  alt: string;
  sizes: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
}) {
  const excerpt = EXCERPTS[name];
  return (
    <div className={cn('excerpt', className)} style={style}>
      <Image
        src={excerpt.src}
        alt={alt}
        width={excerpt.width}
        height={excerpt.height}
        sizes={sizes}
        quality={90}
        loading={eager ? 'eager' : 'lazy'}
      />
    </div>
  );
}
