import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One collection per country. Folder = pillar: src/content/nl/<pillar>/<slug>.md
const articleSchema = z.object({
  title: z.string(), // H1 = the exact phrase people Google
  description: z.string().max(170), // meta description, shown in Google results
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  taxYear: z.number().default(2026),
  // Optional: replaces the 'Figures for tax year …' label (e.g. 'School year 2026-27'), or false to hide it for non-tax articles.
  yearLabel: z.union([z.string(), z.literal(false)]).optional(),
  tldr: z.array(z.string()).min(2).max(5), // the key-numbers box
  youtubeId: z.string().optional(), // e.g. "dQw4w9WgXcQ" from a Shorts URL
  instagramUrl: z.string().url().optional(), // the Reel; plays on the page after a tap (click-to-load, no cookies before that)
  mainVideo: z.enum(['youtube', 'instagram']).optional(), // which one plays on the page; default: YouTube if set, else Instagram
  products: z.array(z.string()).default([]), // keys from PRODUCTS in src/config/site.ts
  inlineProduct: z.string().optional(), // a product whose CTA sits inside the article body; the layout then skips its automatic CTAs
  affiliates: z.array(z.string()).default([]), // keys from AFFILIATES
  disclosure: z.string().optional(), // paid-promotion notice shown under the byline, before any affiliate link (e.g. Action requires it)
  sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  // 3-5 questions phrased the way people Google them. Shown at the end + FAQPage schema. Answers may use <strong>/<a>.
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  toc: z.boolean().optional(), // force the "In this guide" box on/off; default: on when the article has 4+ sections
  draft: z.boolean().default(false),
});

export const collections = {
  nl: defineCollection({
    loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/nl' }),
    schema: articleSchema,
  }),
  // es: defineCollection({ loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/es' }), schema: articleSchema }),
};
