import type { Picture } from '../lib/images';
import { Icon } from './Icon';
import { Screenshot } from './Screenshot';

export interface GalleryItem {
  /** The small image shown on the page. */
  picture: Picture;
  /** The large image opened by clicking the small one (see Lightbox.astro). */
  full: Picture;
  caption?: string;
}

interface GalleryProps {
  items: GalleryItem[];
  /** How many empty areas to show while there are no screenshots yet. */
  placeholders?: number;
}

/** "Screenshots" section of a project page, laid out like the Markdown sections above it. */
export function Gallery({ items, placeholders = 3 }: GalleryProps) {
  const empty = items.length === 0;
  // The main screenshot is number 1, so the gallery placeholders start at 2.
  const slots = empty ? Array.from({ length: placeholders }, (_, index) => index + 2) : [];
  // Full-screen browser shots are wide; app windows are closer to 4:3. Small images take the
  // shape of the screenshots so nothing is cut off, and wide ones sit two to a row.
  const wide = !empty && items.every((item) => item.picture.width / item.picture.height > 1.5);
  const columns = wide
    ? 'grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))]'
    : 'grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]';

  return (
    <section className="grid grid-cols-1 border-t border-line py-10 md:grid-cols-[250px_minmax(0,1fr)]">
      <h2 className="pb-4 font-display text-2xl leading-[1.3] font-extrabold tracking-[-0.02em] md:pr-10 md:pb-0">
        Screenshots
      </h2>
      <div className={`grid ${columns} gap-5`}>
        {items.map((item) => (
          <figure key={item.picture.src} className="flex flex-col gap-2.5">
            <a
              href={item.full.src}
              data-lightbox
              data-width={item.full.width}
              data-height={item.full.height}
              data-caption={item.caption}
              className="group relative block cursor-zoom-in overflow-hidden rounded-xl border border-line transition-[box-shadow,border-color] duration-200 hover:border-accent hover:shadow-[0_14px_28px_-16px_rgb(17_24_39/0.4)] motion-reduce:transition-none"
            >
              <span className="sr-only">View larger: </span>
              <Screenshot
                picture={item.picture}
                placeholder=""
                ratio={wide ? '16/9' : '4/3'}
                className="transition-transform duration-[400ms] group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
              />
              <span className="absolute right-2 bottom-2 flex size-8 items-center justify-center rounded-lg bg-ink/80 text-white transition-colors duration-200 group-hover:bg-accent motion-reduce:transition-none">
                <Icon name="expand" />
              </span>
            </a>
            {item.caption && <figcaption className="text-[15px] leading-[1.5] text-muted">{item.caption}</figcaption>}
          </figure>
        ))}
        {slots.map((number) => (
          <figure key={number} className="flex flex-col gap-2.5">
            <Screenshot placeholder={`Screenshot ${number}`} ratio="4/3" className="rounded-xl" />
            <figcaption className="text-[15px] leading-[1.5] text-muted">{`[CAPTION ${number}]`}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
