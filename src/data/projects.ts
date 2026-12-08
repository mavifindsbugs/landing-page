export type CardElement = 'fire' | 'water' | 'electric' | 'psychic' | 'grass' | 'metal';

export type CardRarity =
  | 'basic'
  | 'holo'
  | 'reverse'
  | 'cosmos'
  | 'radiant'
  | 'fullart'
  | 'vmax'
  | 'rainbow'
  | 'gold';

export type CardLayout = 'classic' | 'radiant' | 'fullart';

export type ArtworkMotif =
  | 'fibonacci'
  | 'cscolors'
  | 'groovity'
  | 'holodeck'
  | 'widget'
  | 'planet'
  | 'chest'
  | 'mystery';

export interface ProjectMove {
  cost: number;
  name: string;
  power: string;
  description: string;
}

export interface ProjectCard {
  id: string;
  setNumber: string;
  name: string;
  stage: string;
  hp: string;
  hpLabel: string;
  element: CardElement;
  rarity: CardRarity;
  tagline: string;
  year: string;
  role: string;
  artwork: {
    motif?: ArtworkMotif;
    palette: [string, string, string];
    imageUrl?: string;
    imageStyle?: 'cover' | 'pixel-sprite';
  };
  ability: {
    badge: string;
    name: string;
    description: string;
  };
  move: ProjectMove;
  stack: string[];
  fullStack?: string[];
  previewImage?: string;
  flavorText: string;
  details: string;
  links: {
    live?: string;
    repo?: string;
  };
}

export const SITE = {
  name: 'mavifindsbugs - Vitas',
  avatar: '/avatar.jpg',
  bio: 'Software engineer building web apps, services, infra, small tools or whatever comes to my mind. Mostly with Svelte, TypeScript and Python or whatever gets the job done.',
  github: 'https://github.com/mavifindsbugs'
} as const;

export const ELEMENT_META: Record<CardElement, { category: string }> = {
  fire: { category: 'Optics & Motion' },
  water: { category: 'Local & Edge' },
  electric: { category: 'Cloud & Infra' },
  psychic: { category: 'Astronomy' },
  grass: { category: 'Media & Gen' },
  metal: { category: 'CLI & Build' }
};

export const RARITY_META: Record<
  CardRarity,
  { label: string; badge: string; stars: number; layout: CardLayout }
> = {
  basic: { label: 'Basic Matte', badge: 'BASIC', stars: 0, layout: 'classic' },
  holo: { label: 'Classic Holo', badge: 'HOLO', stars: 1, layout: 'classic' },
  reverse: { label: 'Reverse Holo', badge: 'REVERSE', stars: 1, layout: 'classic' },
  cosmos: { label: 'Cosmos Holo', badge: 'COSMOS', stars: 2, layout: 'classic' },
  radiant: { label: 'Radiant Prism', badge: 'RADIANT', stars: 2, layout: 'radiant' },
  fullart: { label: 'Full Art EX', badge: 'FULL ART', stars: 2, layout: 'fullart' },
  vmax: { label: 'VMAX Flash', badge: 'VMAX', stars: 3, layout: 'fullart' },
  rainbow: { label: 'Hyper Rainbow', badge: 'HYPER', stars: 3, layout: 'fullart' },
  gold: { label: 'Secret Gold', badge: 'GOLD ★', stars: 3, layout: 'fullart' }
};

export const REAL_PROJECTS: ProjectCard[] = [
  {
    id: 'pixalotl',
    setNumber: '001/008',
    name: 'Pixalotl',
    stage: 'LIVE',
    hp: '2024',
    hpLabel: 'YR',
    element: 'psychic',
    rarity: 'vmax',
    tagline: 'Pay-per-hour game server hosting for Minecraft, Core Keeper & Palworld',
    year: '2024',
    role: 'Founder & Author',
    artwork: {
      palette: ['#1d0917', '#db2777', '#f9a8d4'],
      imageUrl: '/projects/pixalotl-logo.png',
      imageStyle: 'pixel-sprite'
    },
    ability: {
      badge: 'PRODUCT',
      name: 'Scale-to-Zero Hosting',
      description:
        'Spin up Minecraft, Core Keeper or Palworld servers and pay only for active hours.'
    },
    move: {
      cost: 3,
      name: 'Ansible + Stripe Metering',
      power: '60s',
      description:
        'Provisions Hetzner VMs and Pterodactyl panels on demand with hourly credit burn.'
    },
    stack: ['Ansible', 'FastAPI', 'Hetzner', 'Stripe'],
    fullStack: [
      'SvelteKit',
      'Svelte 5',
      'TypeScript',
      'Tailwind CSS',
      'Python FastAPI',
      'Ansible',
      'Hetzner Cloud',
      'Pterodactyl',
      'Supabase',
      'Stripe',
      'Cloudflare Workers'
    ],
    previewImage: '/projects/pixalotl-preview.png',
    flavorText:
      'Built to avoid paying monthly for game servers that sit idle all week.',
    details:
      'Pixalotl pairs a SvelteKit (Svelte 5) frontend on Cloudflare Workers with a Python FastAPI backend that orchestrates Hetzner Cloud VMs, persistent volumes, Cloudflare DNS, Let’s Encrypt SSL and Pterodactyl game panels via Ansible playbooks. Supabase covers Postgres and auth and Stripe Checkout handles payments.',
    links: {
      live: 'https://pixalotl.com'
    }
  },
  {
    id: 'freebonacci',
    setNumber: '002/008',
    name: 'freebonacci',
    stage: 'LIVE',
    hp: '2026',
    hpLabel: 'YR',
    element: 'water',
    rarity: 'fullart',
    tagline: 'Zero-cookie, real-time planning poker running on Cloudflare Workers',
    year: '2026',
    role: 'Author',
    artwork: {
      motif: 'fibonacci',
      palette: ['#0c1222', '#1d4ed8', '#93c5fd']
    },
    ability: {
      badge: 'TOOL',
      name: 'Instant Rooms',
      description:
        'No accounts, no cookies, no ads. Share a URL and vote on story points.'
    },
    move: {
      cost: 2,
      name: 'PartyServer Sync',
      power: 'EDGE',
      description:
        'Broadcasts live room votes, averages and agreement state over Durable Object WebSockets.'
    },
    stack: ['CF Workers', 'PartyServer', 'Alpine.js'],
    fullStack: [
      'Cloudflare Workers',
      'PartyServer',
      'PartySocket',
      'Alpine.js',
      'Tailwind CSS',
      'Zod',
      'Vite'
    ],
    previewImage: '/projects/freebonacci-preview.png',
    flavorText:
      'Runs on the edge and scales to infinity, for the five people who will ever use it.',
    details:
      'freebonacci is a planning poker monorepo. The backend runs on Cloudflare Workers with PartyServer and Zod validation. The frontend uses Vite, Alpine.js, PartySocket and Tailwind CSS v4, with Fibonacci decks, vote reveals and round history.',
    links: {
      live: 'https://freebonacci.app',
      repo: 'https://github.com/mavifindsbugs/freebonacci'
    }
  },
  {
    id: 'groovity',
    setNumber: '003/008',
    name: 'Groovity',
    stage: 'OSS',
    hp: '2025',
    hpLabel: 'YR',
    element: 'grass',
    rarity: 'radiant',
    tagline: 'Self-hosted Spotify song queue for parties & events',
    year: '2025',
    role: 'Author',
    artwork: {
      motif: 'groovity',
      palette: ['#061c12', '#15803d', '#4ade80']
    },
    ability: {
      badge: 'APP',
      name: 'QR Song Requests',
      description:
        'Shows the active Spotify track on a tablet while guests scan a QR code to add songs.'
    },
    move: {
      cost: 2,
      name: 'Self-Hosted Queue',
      power: 'DOCKER',
      description:
        'Runs Spotify OAuth, track search and persistent queue state in Docker + Postgres.'
    },
    stack: ['Spotify API', 'Docker', 'Postgres'],
    fullStack: ['SvelteKit', 'Svelte 5', 'Bun', 'PostgreSQL', 'Spotify API', 'Docker', 'Nginx'],
    previewImage: '/projects/groovity-preview.png',
    flavorText:
      'Pass the aux without passing your phone around the living room.',
    details:
      'Groovity is a self-hosted SvelteKit (Svelte 5) + Bun + PostgreSQL party jukebox powered by the Spotify API and QR code requests, deployed with Docker Compose and Nginx.',
    links: {
      repo: 'https://github.com/mavifindsbugs/groovity'
    }
  },
  {
    id: 'cscolors',
    setNumber: '004/008',
    name: 'CS Colors',
    stage: 'ARCHIVED',
    hp: '2023',
    hpLabel: 'YR',
    element: 'fire',
    rarity: 'cosmos',
    tagline: 'Fast search engine for Counter-Strike 2 skins, stickers & graffiti by color',
    year: '2023',
    role: 'Author',
    artwork: {
      motif: 'cscolors',
      palette: ['#1a0d12', '#db2777', '#fde047']
    },
    ability: {
      badge: 'SEARCH',
      name: 'Query by Color & Tag',
      description:
        'Find skins and stickers using queries like "yellow holo sticker !blue" or "blue m4 bravo".'
    },
    move: {
      cost: 2,
      name: 'ColorThief Pipeline',
      power: 'CS2',
      description:
        'Extracts dominant item palettes into JSON and serves instant filtered lookups via Supabase.'
    },
    stack: ['ColorThief', 'Supabase', 'CS2 API'],
    fullStack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Supabase', 'ColorThief', 'Netlify'],
    previewImage: '/projects/cscolors-preview.png',
    flavorText:
      'My first Svelte project. Built for fun, a bit messy under the hood, but fast.',
    details:
      'Now archived. CS Colors paired a SvelteKit + TypeScript + Supabase search frontend deployed on Netlify with color palettes extracted by cscolors-extractor from ByMykel/CSGO-API, making it easy to hunt down CS2 skins, stickers and graffiti by color and negation tags.',
    links: {
      live: 'https://cscolors.netlify.app',
      repo: 'https://github.com/mavifindsbugs/cscolors'
    }
  },
  {
    id: 'landing-page',
    setNumber: '005/008',
    name: 'This Site',
    stage: 'META',
    hp: '2026',
    hpLabel: 'YR',
    element: 'metal',
    rarity: 'holo',
    tagline: 'Interactive holographic project deck built with Svelte 5 and Bun',
    year: '2026',
    role: 'Author',
    artwork: {
      motif: 'holodeck',
      palette: ['#181308', '#a16207', '#fde68a']
    },
    ability: {
      badge: 'DECK',
      name: 'Project Cards',
      description:
        'Shows each project as a collector card you can tilt and open.'
    },
    move: {
      cost: 2,
      name: 'CSS Foil Shaders',
      power: '9x',
      description:
        'Foil layers driven by hover-tilt, in 9 different finishes.'
    },
    stack: ['Svelte 5', 'hover-tilt', 'CSS Shaders'],
    fullStack: ['Svelte 5', 'TypeScript', 'Bun', 'Vite', 'hover-tilt', 'CSS Container Queries'],
    flavorText:
      'Yes, you are looking at it right now.',
    details:
      'This landing page shows each project as a trading card. It is built with Svelte 5, Vite and Bun, uses hover-tilt for the tilt, container queries to scale the cards and custom CSS foil layers for the finishes.',
    links: {
      live: 'https://me.mavz.eu',
      repo: 'https://github.com/mavifindsbugs/landing-page'
    }
  },
  {
    id: 'idle-space-explorer',
    setNumber: '006/008',
    name: 'Idle Space Explorer',
    stage: 'WIP',
    hp: '2026',
    hpLabel: 'WIP',
    element: 'psychic',
    rarity: 'reverse',
    tagline: 'Procedural 3D space idle game with ARPG-style planet crafting',
    year: '2026',
    role: 'Collaborator',
    artwork: {
      motif: 'planet',
      palette: ['#080b1c', '#4f46e5', '#38bdf8']
    },
    ability: {
      badge: 'WIP',
      name: 'Planets as Loot',
      description:
        'Procedurally rolls 3D planets with T8 to T1 prefixes, suffixes, rarities and socketable moons.'
    },
    move: {
      cost: 3,
      name: 'Unity 6 + Orb Crafting',
      power: '3D',
      description:
        'Combines procedural planet meshes, URP ShaderGraph and PoE-inspired orb rerolling.'
    },
    stack: ['Unity 6', 'C#', 'ShaderGraph', 'URP'],
    fullStack: [
      'Unity 6 (6000.6)',
      'C#',
      'Universal Render Pipeline',
      'ShaderGraph',
      'UI Toolkit',
      'Procedural Mesh Generation'
    ],
    flavorText:
      'Work in progress. Still hunting for a T1 god roll planet for my solar system.',
    details:
      'An in-progress Unity 6 (URP) space idle game inspired by Path of Exile itemization. Planets are procedurally generated 3D meshes with custom ShaderGraph materials, rolled across T8 to T1 prefix/suffix tiers, crafted with currency orbs and slotted into your solar system alongside socketable moons.',
    links: {}
  },
  {
    id: 'ha-ios-widget',
    setNumber: '007/008',
    name: 'HA iOS Widget',
    stage: 'OSS',
    hp: '2025',
    hpLabel: 'YR',
    element: 'electric',
    rarity: 'basic',
    tagline: 'Minimal Scriptable iOS home-screen widget for Home Assistant sensors',
    year: '2025',
    role: 'Author',
    artwork: {
      motif: 'widget',
      palette: ['#0c1724', '#0284c7', '#fbbf24']
    },
    ability: {
      badge: 'IOS',
      name: 'Glanceable Sensors',
      description:
        'Displays Home Assistant temperature, humidity and active light counts on the iOS home screen.'
    },
    move: {
      cost: 1,
      name: 'Scriptable REST Poll',
      power: '3.5KB',
      description:
        'Single-file Scriptable JS querying HA entity states and SF Symbols with zero companion app.'
    },
    stack: ['Scriptable', 'Home Assistant', 'SF Symbols'],
    fullStack: [
      'JavaScript',
      'Scriptable (iOS)',
      'Home Assistant REST API',
      'Jinja2 Template Sensor',
      'SF Symbols'
    ],
    flavorText:
      'One tiny JavaScript file for checking room temp and lights left on at a glance.',
    details:
      'A single-file Scriptable widget for iOS that authenticates via a Home Assistant long-lived token, pulls configurable sensor entity states (temperature, humidity and a Jinja2 light-count template helper) and renders a compact home-screen tile using native SF Symbols.',
    links: {
      repo: 'https://github.com/mavifindsbugs/homeassistant-ios-widget'
    }
  },
  {
    id: 'stardew-network-chest',
    setNumber: '008/008',
    name: 'NetworkChest',
    stage: 'MOD',
    hp: '2024',
    hpLabel: 'YR',
    element: 'grass',
    rarity: 'basic',
    tagline: 'Stardew Valley mod combining every chest on your farm into one menu',
    year: '2024',
    role: 'Author',
    artwork: {
      motif: 'chest',
      palette: ['#161c10', '#854d0e', '#fcd34d']
    },
    ability: {
      badge: 'MOD',
      name: 'Farm-Wide Storage',
      description:
        'Scans every chest across your farm and exposes them in one combined grab menu.'
    },
    move: {
      cost: 1,
      name: 'AE2-Style Access',
      power: 'SMAPI',
      description: 'Hooks into Stardew Valley via C# and a custom ItemGrabMenu overlay.'
    },
    stack: ['C#', 'SMAPI', 'Stardew Valley'],
    fullStack: ['C#', '.NET', 'SMAPI', 'Stardew Valley Modding API'],
    flavorText: 'Inspired by Applied Energistics 2. No more checking twenty chests for one item.',
    details:
      'A lightweight Stardew Valley mod written in C# with SMAPI that scans chests across your farm and merges their inventories into a single CustomItemGrabMenu interface, inspired by the Applied Energistics 2 ME System.',
    links: {
      repo: 'https://github.com/mavifindsbugs/stardew-network-chest'
    }
  },
  {
    id: 'coming-soon',
    setNumber: '?/?',
    name: '???',
    stage: 'SOON',
    hp: '????',
    hpLabel: 'YR',
    element: 'metal',
    rarity: 'basic',
    tagline: 'More projects and experiments coming soon',
    year: '????',
    role: 'Upcoming',
    artwork: {
      motif: 'mystery',
      palette: ['#12141b', '#334155', '#cbd5e1']
    },
    ability: {
      badge: 'NEXT',
      name: 'In the Works',
      description: 'A reserved slot for upcoming projects, tools and experiments.'
    },
    move: {
      cost: 1,
      name: 'More to Come',
      power: '???',
      description: 'Check back later or follow along on GitHub to see what ships next.'
    },
    stack: ['???'],
    flavorText: 'Always building something new.',
    details:
      'Reserved slot for future projects and experiments. Follow along on GitHub to see what gets minted next.',
    links: {}
  }
];
