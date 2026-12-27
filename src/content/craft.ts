export const stack = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'NestJS',
  'PostgreSQL',
  'Redis',
  'Kafka',
  'Web3',
  'Linux',
  'DevOps',
] as const;

/** The stack read as a plant, from the bloom down to the roots. */
export const anatomy = [
  { key: 'react', name: 'React', part: 'bloom', side: 'left', size: 'xl' },
  { key: 'next', name: 'Next.js', part: 'bloom', side: 'right', size: 'lg' },
  {
    key: 'typescript',
    name: 'TypeScript',
    part: 'stem',
    side: 'left',
    size: 'sm',
  },
  { key: 'node', name: 'Node.js', part: 'stem', side: 'right', size: 'lg' },
  { key: 'nest', name: 'NestJS', part: 'stem', side: 'left', size: 'md' },
  { key: 'kafka', name: 'Kafka', part: 'stem', side: 'right', size: 'lg' },
  { key: 'web3', name: 'Web3', part: 'stem', side: 'left', size: 'md' },
  {
    key: 'postgres',
    name: 'PostgreSQL',
    part: 'root',
    side: 'right',
    size: 'sm',
  },
  { key: 'redis', name: 'Redis', part: 'root', side: 'left', size: 'lg' },
  { key: 'linux', name: 'Linux', part: 'root', side: 'right', size: 'xl' },
  { key: 'devops', name: 'DevOps', part: 'root', side: 'left', size: 'md' },
] as const;

export const projects = {
  enigma: {
    source: 'https://github.com/GodHermit/enigma-machine',
    live: 'https://projects.olehproidakov.com/enigma-machine/',
  },
  turing: {
    source: 'https://github.com/GodHermit/turing-machine',
    live: 'https://projects.olehproidakov.com/turing-machine/',
  },
  tupper: {
    source: 'https://github.com/GodHermit/tuppers-formula',
    live: 'https://projects.olehproidakov.com/tuppers-formula/',
  },
} as const;
