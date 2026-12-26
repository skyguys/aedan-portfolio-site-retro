import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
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

export const collections = { siteImages };