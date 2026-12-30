import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

// Each .md file in src/content/posts is a post. The build stops if one of these is missing.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // The color of the post's page, from 0 to 360: 30 orange, 90 yellow, 140 green, 250 blue, 350 pink.
    hue: z.number().min(0).max(360).default(140),
    draft: z.boolean().default(false),
  }),
})

export const collections = { posts }
