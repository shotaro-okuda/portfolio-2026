import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** 外部リンクは https のみ許可（javascript: などの混入を防ぐ） */
const httpsUrl = z
  .url()
  .refine((u) => u.startsWith('https://'), { message: 'https:// で始まる URL のみ許可' });

const works = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(140),
    date: z.coerce.date(),
    role: z.string(),
    tags: z.array(z.string()).default([]),
    /** 公開サイト / リポジトリ */
    url: httpsUrl.optional(),
    repo: httpsUrl.optional(),
    /** true の間は一覧・詳細ともにビルドから除外 */
    draft: z.boolean().default(false),
  }),
});

export const collections = { works };
