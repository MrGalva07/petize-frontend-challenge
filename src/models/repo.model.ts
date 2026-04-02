import { z } from 'zod';

export const RepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  full_name: z.string(),
  html_url: z.string().url(),
  description: z.string().nullable(),
  stargazers_count: z.number(),
  language: z.string().nullable(),
  updated_at: z.string(),
  forks_count: z.number(),
  watchers_count: z.number(),
});

export type Repo = z.infer<typeof RepoSchema>;