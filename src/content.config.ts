import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// sitereal content type: artikel
const artikel = defineCollection({
  loader: glob({ base: './src/content/artikel', pattern: '*.{md,mdx,json}' }),
  schema: z.looseObject({
    id: z.string().optional(),
    title: z.string().optional(),
    slug: z.string().optional(),
    datum: z.union([z.string(), z.date()]).optional(),
    kurztext: z.string().optional(),
    inhalt: z.string().optional(),
    titelbild: z.string().optional(),
    created: z.string().optional(),
    order: z.number().optional(),
    draft: z.boolean().optional(),
  }),
});

export const collections = {
  artikel,
};
