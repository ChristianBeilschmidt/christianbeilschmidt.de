import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Complete list of publications, talks and other contributions.
 * Entries with `selected: true` appear under "Selected Publications" on the start page.
 */
const publications = defineCollection({
  loader: file("src/data/publications.json"),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    /** Conference, journal or event as it should be cited, e.g. "BTW 2023: 837-849". */
    venue: z.string(),
    year: z.number().int(),
    type: z.enum([
      "journal",
      "conference",
      "workshop",
      "preprint",
      "thesis",
      "abstract",
      "talk",
      "tutorial",
      "podcast",
      "magazine",
    ]),
    url: z.url().optional(),
    selected: z.boolean().default(false),
  }),
});

export const collections = { publications };
