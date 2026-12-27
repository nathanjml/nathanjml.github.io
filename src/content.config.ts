import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One Markdown file per role in src/content/experience/.
 * The text between the --- lines is checked against this shape at build time,
 * so a typo or a missing field fails the build instead of reaching the site.
 */
const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experience' }),
  schema: z.object({
    title: z.string(),
    company: z.string(),
    location: z.string(),
    /** Shown as written, e.g. "Oct 2023 – Present". */
    dates: z.string(),
    /** The paragraph shown on the home page row. */
    summary: z.string(),
    stack: z.array(z.string()).default([]),
    /** Home page order: 1 is first (most recent). */
    order: z.number(),
  }),
});

/** One Markdown file per personal project in src/content/projects/. */
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** One line, shown under the name on the card and the project page. */
      tagline: z.string(),
      /** Two or three sentences, shown on the home page card. */
      summary: z.string(),
      role: z.string(),
      timeline: z.string(),
      status: z.string(),
      link: z.object({ label: z.string(), url: z.url() }).optional(),
      stack: z.array(z.string()).default([]),
      /** Main screenshot: top of the card and of the project page. */
      cover: z.object({ src: image(), alt: z.string() }).optional(),
      /** More screenshots, shown in a grid on the project page. */
      gallery: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      order: z.number(),
    }),
});

export const collections = { experience, projects };
