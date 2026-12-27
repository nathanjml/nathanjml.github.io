import type { Picture } from '../lib/images';

interface ScreenshotProps {
  /** The image to show. Leave out to show a labelled empty area instead. */
  picture?: Picture;
  /** Label for the empty area, e.g. "Obex screenshot". */
  placeholder: string;
  ratio: '16/9' | '4/3';
  /** Load right away (for the image at the top of a page) instead of lazily. */
  eager?: boolean;
  className?: string;
}

const ratios = { '16/9': 'aspect-video', '4/3': 'aspect-4/3' } as const;

/**
 * A screenshot, or a clearly marked empty area where one belongs.
 * An image of a different shape is cropped to fit, keeping its top-left corner,
 * where an app's name and navigation usually are.
 */
export function Screenshot({ picture, placeholder, ratio, eager = false, className = '' }: ScreenshotProps) {
  if (!picture) {
    return (
      <div
        data-placeholder="screenshot"
        className={`flex ${ratios[ratio]} w-full items-center justify-center bg-shot px-4 text-center text-[15px] font-semibold text-muted ${className}`}
      >
        {placeholder}
      </div>
    );
  }

  return (
    <img
      src={picture.src}
      width={picture.width}
      height={picture.height}
      alt={picture.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`${ratios[ratio]} w-full bg-shot object-cover object-top-left ${className}`}
    />
  );
}
