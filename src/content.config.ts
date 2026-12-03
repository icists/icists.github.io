// Content schema. Every text, link and image on the site lives in src/content/*.yaml;
// this file only describes the shape of that data so mistakes are caught at build time.
// Text fields marked "markdown" accept **bold**, _italic_ and [links](https://...).
import { defineCollection, type ImageFunction } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** One YAML file (or a folder of them) = one collection. Entry ids are the file names. */
const yaml = (pattern: string) => {
  const slash = pattern.lastIndexOf('/');
  const folder = slash === -1 ? '' : `/${pattern.slice(0, slash)}`;
  return glob({ base: `./src/content${folder}`, pattern: pattern.slice(slash + 1) });
};

const link = z.object({ label: z.string(), href: z.string() });
const namedLink = z.object({ name: z.string(), href: z.string().optional() });
const markdown = z.string();

const site = defineCollection({
  loader: yaml('site.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      fullName: z.string(),
      tagline: z.string(),
      logo: image(),
      email: z.string(),
      instagram: link,
      president: z.object({ title: z.string(), name: z.string(), phone: z.string() }),
      address: z.object({ lines: z.array(z.string()), mapUrl: z.string() }),
      foundedYear: z.number(),
      nav: z.array(link.extend({ children: z.array(link).optional() })),
      footer: z.object({ title: z.string(), emailLabel: z.string(), instagramLabel: z.string() }),
    }),
});

const hero = (image: ImageFunction) =>
  z.object({
    image: image(),
    eyebrow: z.string().optional(),
    title: markdown,
    subtitle: z.string().optional(),
  });

const home = defineCollection({
  loader: yaml('home/*.yaml'),
  schema: ({ image }) =>
    z.object({
      lang: z.enum(['ko', 'en']),
      title: z.string(),
      description: z.string(),
      languageSwitch: link,
      hero: hero(image).extend({
        buttons: z.array(link.extend({ icon: z.enum(['instagram']).optional() })),
      }),
      values: z.object({
        title: z.string(),
        items: z.array(z.object({ icon: image(), title: z.string(), text: z.string() })),
      }),
      projects: z.object({
        title: z.string(),
        items: z.array(
          z.object({
            title: z.string(),
            years: z.string(),
            text: markdown,
            image: image(),
            imageAlt: z.string(),
            link: link,
          }),
        ),
      }),
    }),
});

const introduction = defineCollection({
  loader: yaml('pages/introduction.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      hero: hero(image),
      letter: markdown,
      stats: z.array(z.object({ value: z.string(), label: z.string() })),
      values: z.object({
        title: z.string(),
        items: z.array(z.object({ title: z.string(), text: z.string() })),
      }),
    }),
});

const divisions = defineCollection({
  loader: yaml('pages/divisions.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      items: z.array(
        z.object({
          name: z.string(),
          text: z.string(),
          image: image(),
          theme: z.enum(['yellow', 'navy', 'sky', 'black']),
        }),
      ),
    }),
});

const newsroom = defineCollection({
  loader: yaml('pages/newsroom.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      items: z.array(z.object({ outlet: z.string(), headline: z.string(), href: z.string(), image: image() })),
    }),
});

/** A past event with a poster: used by the conference, GRAFFITI and Hackafair pages. */
const edition = (image: ImageFunction) =>
  z.object({
    title: z.string(),
    theme: z.string(),
    poster: image(),
    sections: z.array(
      z.object({
        heading: z.string(),
        items: z.array(markdown).optional(),
        people: z.array(namedLink).optional(),
        style: z.enum(['lines', 'bullets', 'inline']).default('lines'),
      }),
    ),
  });

const conferences = defineCollection({
  loader: yaml('pages/conferences.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      editions: z.array(edition(image)),
    }),
});

const graffiti = defineCollection({
  loader: yaml('pages/graffiti.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      hero: hero(image),
      edition: edition(image).extend({
        sponsors: z.array(z.object({ name: z.string(), logo: image() })),
      }),
      about: z.object({ title: z.string(), body: markdown }),
      blocks: z.array(
        z.object({
          heading: z.string(),
          level: z.enum(['h2', 'h3']).default('h2'),
          body: markdown.optional(),
          items: z.array(markdown).optional(),
        }),
      ),
    }),
});

const hackafair = defineCollection({
  loader: yaml('pages/hackafair.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      hero: z.object({ image: image(), eyebrow: z.string(), logo: image(), logoAlt: z.string() }),
      facts: z.array(z.string()),
      intro: z.object({ title: z.string(), body: markdown }),
      timetable: z.object({ title: z.string(), image: image(), alt: z.string() }),
      edition: edition(image),
      application: z.object({ title: z.string(), buttons: z.array(link) }),
      documents: z.object({
        title: z.string(),
        items: z.array(z.object({ label: z.string(), cover: image(), file: z.string() })),
        buttonLabel: z.string(),
      }),
    }),
});

const scof = defineCollection({
  loader: yaml('scof/*.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      dates: z.string().optional(),
      image: image(),
      imageAlt: z.string(),
      body: markdown,
      // Public Notion page for this edition. Leave empty to hide the button.
      notionUrl: z.string().nullish(),
      notionLabel: z.string(),
      embedNotion: z.boolean().default(false),
    }),
});

const contact = defineCollection({
  loader: yaml('pages/contact.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      heroImage: image(),
      email: z.object({
        heading: z.string(),
        items: z.array(z.object({ text: z.string(), address: z.string() })),
      }),
      phone: z.object({ heading: z.string() }),
      social: z.object({ heading: z.string() }),
      office: z.object({ heading: z.string(), lines: z.array(z.string()), mapEmbed: z.string() }),
      write: z.object({ heading: z.string(), text: z.string(), buttonLabel: z.string(), address: z.string() }),
    }),
});

const blog = defineCollection({
  loader: yaml('pages/blog.yaml'),
  schema: z.object({ title: z.string(), eyebrow: z.string(), body: markdown }),
});

export const collections = {
  site,
  home,
  introduction,
  divisions,
  newsroom,
  conferences,
  graffiti,
  hackafair,
  scof,
  contact,
  blog,
};
