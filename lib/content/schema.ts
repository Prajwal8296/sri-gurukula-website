import { z } from "zod";

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[\d\s-]{7,20}$/, "must be a phone number like +91 73386 04512");

export const schoolSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  tagline: z.string(),
  established: z.number().int().min(1900).max(2100),
  affiliation: z.string(),
  city: z.string().min(1),
  state: z.string().min(1),
  address: z.string().min(1),
  phones: z.array(phoneSchema).min(1),
  whatsapp: z.string().default(""),
  email: z.string().email(),
  ratio: z.string(),
  socials: z.object({
    facebook: z.string().url().or(z.literal("")),
    instagram: z.string().url().or(z.literal("")),
  }),
});

export const mediaRefSchema = z.string().max(300);

export const contentSchema = z.object({
  school: schoolSchema,
  hero: z.object({
    headline: z.string().min(1),
    lede: z.string().min(1),
  }),
  films: z.object({
    campus: mediaRefSchema,
    admission: mediaRefSchema,
  }),
  about: z.object({
    storyTitle: z.string().min(1),
    storyBody: z.array(z.string()),
    vision: z.string().min(1),
    mission: z.array(z.string()),
    chairmanName: z.string().min(1),
    chairmanRole: z.string(),
    chairmanMessage: z.array(z.string()),
  }),
  stats: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })),
  programs: z.array(
    z.object({
      name: z.string().min(1),
      grades: z.string(),
      detail: z.string(),
      icon: z.string(),
      href: z.string().default(""),
    })
  ),
  values: z.array(
    z.object({
      name: z.string().min(1),
      meaning: z.string(),
      summary: z.string(),
      practice: z.array(z.string()),
      outcome: z.string(),
    })
  ),
  facilities: z.array(z.object({ name: z.string().min(1), icon: z.string() })),
  sports: z.array(z.string().min(1)),
  eventPhotos: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string() })),
  hostelGroups: z.array(z.object({ title: z.string().min(1), points: z.array(z.string()) })),
  results: z.array(
    z.object({
      student: z.string().min(1),
      achievement: z.string().min(1),
      detail: z.string(),
      year: z.string(),
      photoId: z.string(),
    })
  ),
  alumni: z.array(
    z.object({
      name: z.string().min(1),
      batch: z.string(),
      note: z.string(),
      photoId: z.string(),
    })
  ),
  transportRoutes: z.array(
    z.object({
      route: z.string().min(1),
      busNumber: z.string().default(""),
      timing: z.string(),
      stops: z.array(z.string()),
    })
  ),
});

export type Content = z.infer<typeof contentSchema>;
