import { defineCollection, z } from "astro:content";
import { file, glob } from "astro/loaders";

const blog = defineCollection({
    loader: glob({ pattern: "**\/[^_]*.{md,mdx}", base: "./src/blog" }),
    schema: z.object({
        title: z.string(),
        author: z.string(),
        date: z.date(),
        description: z.string(),
        draft: z.boolean(),
        category: z.string(),
        tags: z.array(z.string()),
        heroImage: z.string(),
    }),
});


export const collections = { blog };

