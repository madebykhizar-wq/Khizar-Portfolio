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
    outcomes: z.array(z.string()).default([]),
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
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, insights };
