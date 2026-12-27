import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const siteImages = defineCollection({
  loader: file('src/data/images.json'),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      src: image(), // Resolves path to ImageMetadata and validates existence
      alt: z.string().min(1, 'Alt text is required'),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    title_additional_info: z.string(),
    description: z.string(),
    tools: z.string(),
    description_long: z.string(),
    date_range: z.string(),
    github: z.string().optional(),
    images: z.array(z.string()),
    bulletpoints: z.array(z.string())
  }),
})

export const collections = { siteImages, projects };