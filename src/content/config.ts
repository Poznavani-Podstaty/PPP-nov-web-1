import { defineCollection, z } from "astro:content";

const lectures = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    date: z.date(),
    number: z.number().optional(),
    series: z.enum(["basic", "nadivoko", "commentary"]),
    youtubeUrl: z.string().url().optional(),
    summary: z.string(),
    topics: z.array(z.string()),
    level: z.enum(["start", "deep", "extra"]).default("start"),
    isRecommended: z.boolean().default(false),
    previousSlug: z.string().optional(),
    nextSlug: z.string().optional(),
    relatedQuoteSlugs: z.array(z.string()).default([])
  })
});

const quotes = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    number: z.number().optional(),
    date: z.date(),
    quoteText: z.string(),
    author: z.string().default("Poznávání podstaty"),
    topics: z.array(z.string()),
    contextPoints: z.array(z.string()).default([]),
    relatedLectureSlugs: z.array(z.string()).default([])
  })
});

const topics = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    recommendedOrder: z.array(z.string()).default([]),
    featuredLectureSlugs: z.array(z.string()).default([]),
    featuredQuoteSlugs: z.array(z.string()).default([])
  })
});

const references = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    text: z.string(),
    source: z.string().optional()
  })
});

export const collections = {
  lectures,
  quotes,
  topics,
  references
};
