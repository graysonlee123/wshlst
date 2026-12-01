import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Tenancy model (db-less):
 *   src/content/owners/<owner>.yaml        -> one wishlist owner (tenant)
 *   src/content/items/<owner>/<item>.md    -> that owner's items
 *
 * Item ids are "<owner>/<item>", so the owner is derived from the folder.
 * Adding a tenant = add an owner file + a folder. No code changes.
 */

const owners = defineCollection({
  loader: glob({ pattern: "*.{yaml,yml,json}", base: "./src/content/owners" }),
  schema: z.object({
    name: z.string(),
    tagline: z.string().optional(),
    // Shipping/contact notes shown at bottom of list; keep non-sensitive.
    notes: z.string().optional(),
    currency: z.string().length(3).default("USD"),
  }),
});

const items = defineCollection({
  loader: glob({ pattern: "*/**/*.{md,mdx}", base: "./src/content/items" }),
  schema: z.object({
    title: z.string(),
    url: z.url().optional(),
    price: z.number().nonnegative().optional(),
    priority: z.enum(["high", "medium", "low"]).default("medium"),
    status: z.enum(["wanted", "purchased", "archived"]).default("wanted"),
    image: z.url().optional(),
    tags: z.array(z.string()).default([]),
    added: z.coerce.date(),
  }),
});

export const collections = { owners, items };
