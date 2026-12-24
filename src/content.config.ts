import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    h1: z.string(),
    takeaway: z.string(),
    category: z.enum(['iptv-basics', 'playlists-m3u', 'tivimate-players']),
    keyword: z.string(),
    publishDate: z.string(),
    updatedDate: z.string(),
    image: z.string().default('/assets/img/cat-guides.png'),
    imageAlt: z.string(),
    readingTime: z.string(),
    relatedCore: z.object({
      label: z.string(),
      href: z.string(),
    }),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { guides };
