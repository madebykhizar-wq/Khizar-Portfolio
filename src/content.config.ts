import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Case-study narrative. Media and basic metadata (title, images, year,
 * Behance link) come from public/content/projects.json, which the
 * Supabase-backed Portfolio Studio exports. This collection holds only
 * the editorial story, keyed by the same slug. See README → Content.
 */
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    /** Browser and search title. Falls back to title + sector. */
    seoTitle: z.string().optional(),
    order: z.number(),
    summary: z.string(),
    sector: z.string(),
    engagement: z.string(),
    divisions: z.array(z.enum(['brand', 'digital', 'growth'])),
    services: z.array(z.string()),
    industries: z.array(z.string()).default([]),
    caseStudy: z.boolean().default(true),
    context: z.string().optional(),
    challenge: z.string().optional(),
    objectives: z.array(z.string()).default([]),
    strategy: z.string().optional(),
    direction: z.string().optional(),
    execution: z.string().optional(),
    deliverables: z.array(z.string()).default([]),
    palette: z.array(z.object({ name: z.string(), hex: z.string() })).default([]),
    /** The design decisions, in order, each with the pictures that show it. Replaces the Studio export's sections. */
    chapters: z.array(z.object({
      heading: z.string(),
      body: z.string(),
      images: z.array(z.object({ src: z.string(), alt: z.string() })).min(1),
    })).default([]),
    /** One line under the chapters, e.g. to say which pictures are visualisations. */
    galleryNote: z.string().optional(),
    /** Verified, client-approved outcomes only. Never invented. */
    outcomes: z.array(z.string()).default([]),
    // Phase 2 case-study fields. All optional: anything missing renders as a
    // clearly labelled DEMO placeholder or is left out, never guessed.
    /** The brief in two or three sentences. Falls back to `challenge`. */
    brief: z.string().optional(),
    city: z.string().optional(),
    /** Optional looping cover video (muted, no audio). Poster = cover image. */
    coverVideo: z.string().optional(),
    featured: z.boolean().default(false),
    /** Headline results. `demo: true` (default) shows a DEMO badge until the client confirms. */
    results: z.array(z.object({ value: z.string(), label: z.string(), demo: z.boolean().default(true) })).default([]),
    credits: z.array(z.object({ role: z.string(), name: z.string() })).default([]),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topic: z.string(),
    division: z.enum(['brand', 'digital', 'growth']),
    readingTime: z.string(),
    /** Picture at the top of the article and in share previews. A path under public/, 16:9, our own work. */
    image: z.string(),
    imageAlt: z.string(),
    /** Two to four sentences that answer the title directly. Shown as a summary box. */
    summary: z.string().optional(),
    /** Links shown under the article: services, industries, other articles or work. */
    further: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, insights };
