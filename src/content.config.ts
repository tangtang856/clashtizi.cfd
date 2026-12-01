import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const relatedLinkSchema = z.object({
  title: z.string(),
  href: z.string(),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    category: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    relatedLinks: z.array(relatedLinkSchema).default([]),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    platform: z.string(),
    updatedAt: z.string(),
    relatedLinks: z.array(relatedLinkSchema).default([]),
  }),
});

const glossary = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/glossary" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    category: z.string(),
    updatedAt: z.string(),
    relatedLinks: z.array(relatedLinkSchema).default([]),
  }),
});

export const collections = { blog, guides, glossary };
