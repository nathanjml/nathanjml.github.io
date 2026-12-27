import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/** A resized, compressed image ready for a plain <img> tag. */
export interface Picture {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * Resizes a screenshot at build time and converts it to WebP.
 * React components cannot use Astro's <Image>, so pages call this and pass
 * the result down as props.
 */
export async function toPicture(image: { src: ImageMetadata; alt: string }, width: number): Promise<Picture> {
  const targetWidth = Math.min(width, image.src.width);
  const result = await getImage({ src: image.src, width: targetWidth, format: 'webp' });
  return {
    src: result.src,
    width: targetWidth,
    height: Math.round((image.src.height / image.src.width) * targetWidth),
    alt: image.alt,
  };
}
