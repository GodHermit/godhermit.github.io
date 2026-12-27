export const profile = {
  siteUrl: 'https://olehproidakov.com',
  email: 'oleh.proidakov@gmail.com',
  github: 'https://github.com/GodHermit',
  linkedin: 'https://www.linkedin.com/in/oleh-proidakov/',
  telegram: 'https://t.me/GodHermit',
} as const;

export const correspondence = [
  {
    key: 'github',
    label: 'GitHub',
    handle: '@GodHermit',
    href: profile.github,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/oleh-proidakov',
    href: profile.linkedin,
  },
  {
    key: 'telegram',
    label: 'Telegram',
    handle: '@GodHermit',
    href: profile.telegram,
  },
] as const;

/** Sections in reading order; the ids double as URL anchors. */
export const sections = ['about', 'beyond', 'craft', 'contact'] as const;

export type SectionId = (typeof sections)[number];

export const navigation = [
  { key: 'projects', href: '#projects' },
  { key: 'about', href: '#about' },
  { key: 'contact', href: '#contact' },
] as const;
