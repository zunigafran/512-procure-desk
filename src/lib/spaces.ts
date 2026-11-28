import { z } from "zod";

export const spacesSchema = z.object({
  id: z.string(),
  headline: z.string(),
  image: z.string(),
  href: z.string(),
  size: z.string(),
});

export type Space = z.infer<typeof spacesSchema>;
