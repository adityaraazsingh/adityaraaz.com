import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tag: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    website: z.string().url().optional(),
    websiteLabel: z.string().optional(),
    website2: z.string().url().optional(),
    website2Label: z.string().optional(),
    github: z.string().url().optional(),
    order: z.number(),
    highlights: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };
