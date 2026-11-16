import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tldr: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    updateNote: z.string().optional(),
    updateSection: z.string().optional(),
    cover: z.string().optional(),
    coverDark: z.string().optional(),
    ogImage: z.string().optional(),
    linkedin: z.string().url().optional(),
  }),
});

export const collections = { writing };
