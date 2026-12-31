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

const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    bulletpoints: z.array(z.string()),
    primary_info: z.string(),
    secondary_info: z.string(),
    tertiary_info: z.string().optional()
  })
})

const tools = defineCollection({
  loader: glob({ base: './src/content/tools', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    class_name: z.string(),
    class_name_alt: z.string().optional(),
    title: z.string()
  })
})

const photography = defineCollection({
  loader: glob({ base: './src/content/photography', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    images: z.array(z.string())
  })
})

const contact = defineCollection({
  loader: glob({ base: './src/content/contact', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    link: z.string(),
  })
})

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(), // long title
    title_short: z.string().optional(), // short title - optional
    description: z.string().optional(),
    thumbnail: z.string(),
    date: z.iso.date('Use YYYY-MM-DD format'),
    // heading: z.string()
  })
})

export const collections = { siteImages, projects, work, tools, photography, contact, blog };