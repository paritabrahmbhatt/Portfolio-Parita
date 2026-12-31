import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Any text field may hold "[VERIFY / ADD] what is missing".
// Drafts show the marker. The live build leaves the field out. See src/lib/content.ts.

const link = z.object({ label: z.string(), url: z.string() });

const profile = defineCollection({
  loader: glob({ base: './src/content/data', pattern: 'profile.yaml' }),
  schema: z.object({
    name: z.string(),
    lens: z.string(),
    bio: z.array(z.string()),
    location: z.string(),
    email: z.string(),
    officeHours: z.string(),
    availability: z.object({ show: z.boolean(), text: z.string() }),
    links: z.array(link),
    industrySite: z.string(),
  }),
});

const interests = defineCollection({
  loader: file('src/content/data/interests.yaml'),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    question: z.string(),
    evidence: z.string(),
    projects: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      question: z.string(),
      kind: z.enum(['Machine learning', 'Statistical analysis', 'Data engineering', 'Data visualization']),
      period: z.string(),
      context: z.string(),
      role: z.string(),
      methods: z.array(z.string()),
      tools: z.array(z.string()),
      data: z.string(),
      reproducibility: z.string(),
      limitations: z.array(z.string()),
      links: z.array(link).default([]),
      image: image().optional(),
      imageAlt: z.string().optional(),
      // Shown as a small diagram when there is no picture.
      steps: z.array(z.string()).max(4).default([]),
      order: z.number(),
      hidden: z.boolean().default(false),
    }).refine((p) => !p.image || p.imageAlt, { message: 'Add imageAlt to describe the image.' }),
});

const publications = defineCollection({
  loader: file('src/content/data/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    year: z.string(),
    status: z.enum(['Published', 'Accepted', 'Under review', 'Preprint', 'Working paper']),
    abstract: z.string().optional(),
    bibtex: z.string().optional(),
    links: z.array(link).default([]),
  }),
});

const education = defineCollection({
  loader: file('src/content/data/education.yaml'),
  schema: z.object({
    order: z.number(),
    degree: z.string(),
    institution: z.string(),
    dates: z.string(),
    focus: z.string().optional(),
    initials: z.string(),
    thesis: z.string().optional(),
    advisor: z.string().optional(),
    coursework: z.array(z.string()).default([]),
    honors: z.array(z.string()).default([]),
  }),
});

const experience = defineCollection({
  loader: file('src/content/data/experience.yaml'),
  schema: z.object({
    order: z.number(),
    role: z.string(),
    organization: z.string(),
    dates: z.string(),
    scope: z.string(),
    points: z.array(z.string()),
    earlier: z.string().optional(),
    initials: z.string(),
    governance: z.string().optional(),
  }),
});

const service = defineCollection({
  loader: file('src/content/data/service.yaml'),
  schema: z.object({
    order: z.number(),
    kind: z.enum(['Teaching', 'Service']),
    title: z.string(),
    where: z.string(),
    dates: z.string(),
    detail: z.string(),
  }),
});

const talks = defineCollection({
  loader: file('src/content/data/talks.yaml'),
  schema: z.object({
    kind: z.enum(['Talk', 'Poster']),
    title: z.string(),
    where: z.string(),
    date: z.string().optional(),
    links: z.array(link).default([]),
  }),
});

const certifications = defineCollection({
  loader: file('src/content/data/certifications.yaml'),
  schema: z.object({
    order: z.number(),
    main: z.boolean().default(false),
    title: z.string(),
    issuer: z.string(),
    dates: z.string().optional(),
    url: z.string().optional(),
  }),
});

export const collections = { profile, interests, projects, publications, education, experience, certifications, service, talks };
