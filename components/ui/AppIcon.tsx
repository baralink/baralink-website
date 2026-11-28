import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * The BaraLink app icon as a phone shows it. The files are square on purpose (platforms apply
 * their own mask), so the rounding is done here, at the iOS ratio of about 22.5%.
 */
export function AppIcon({
  size = 56,
  alt = 'BaraLink',
  eager = false,
  className,
}: {
  size?: number;
  /** Empty string when the name "BaraLink" is already written next to it. */
  alt?: string;
  eager?: boolean;
  className?: string;
}) {
  // the smallest ready-made export that stays sharp on a 3x screen
  const src = size <= 40 ? 'ios/ios-spotlight-120.png' : size <= 60 ? 'ios/ios-iphone-180.png' : 'android/android-playstore-512.png';
  return (
    <Image
      src={`/assets/baralink-icons/${src}`}
      alt={alt}
      width={size}
      height={size}
      unoptimized
      loading={eager ? 'eager' : 'lazy'}
      className={cn('shrink-0 rounded-[22.5%] shadow-[0_0_0_1px_rgb(15_23_42/8%),0_6px_16px_-6px_rgb(26_26_230/45%)]', className)}
      style={{ width: size, height: size }}
    />
  );
}
