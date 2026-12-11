export type ExperienceEntry = {
  role: string
  company: string
  start: string
  end: string
  location: string
  description: string
  previousRole?: {
    title: string
    period: string
  }
}

export type EducationEntry = {
  institution: string
  program: string
  period: string
}

export type ContactLink = {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'email'
}

export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  name: string
  tagline: string
  description: string
  tech: string[]
  links: ProjectLink[]
  nameStyle?: 'sunset'
}

export const profile = {
  name: 'tiberius gherac',
  location: 'Kalmar, Sweden',
  github: 'https://github.com/TiberiusGh',
  linkedin: 'https://www.linkedin.com/in/tiberius-gh',
  email: 'tiberius.gherac@gmail.com',
  repoUrl: 'https://github.com/TiberiusGh/portfolio-website'
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Junior Developer',
    company: 'Sourceful Energy',
    start: 'Sept 2025',
    end: 'Jan 2026',
    location: 'Kalmar, Sweden',
    description:
      'Feature work on a React Native app that controls solar panels, batteries and EV chargers.'
  },
  {
    role: 'Teaching Assistant',
    company: 'Linnéuniversitetet',
    start: 'Jan 2025',
    end: 'Apr 2025',
    location: 'Kalmar, Sweden',
    description:
      'Supported other web programming students in their learning, during my second year of the program.'
  },
  {
    role: 'Registered Nurse',
    company: 'Region Kalmar län — BUP Akutavdelning',
    start: 'June 2021',
    end: 'Present',
    location: 'Kalmar, Sweden',
    description:
      'Emergency psychiatric care for children and adolescents, working closely with social services and schools.',
    previousRole: {
      title: 'Skötare (nursing assistant)',
      period: 'Dec 2019 – June 2021'
    }
  }
]

export const education: EducationEntry[] = [
  {
    institution: 'Linnéuniversitetet',
    program: 'BSc Computer Science — Web Programming specialization, 180 HP',
    period: '2024–2027'
  },
  {
    institution: 'Linnéuniversitetet',
    program: 'BSc Nursing, 180 HP',
    period: '2018–2021'
  }
]

export const educationNote =
  'I like learning across fields. Before settling on web development, I also took standalone university courses in Generative Programming (Blekinge Tekniska Högskola), Argumentation Analysis (Stockholms universitet), and Basic Finance (Göteborgs universitet) — exploring different ways of thinking before choosing a path.'

export const projects: Project[] = [
  {
    name: 'Mission Creep',
    tagline:
      'Turn plans, chores and inside jokes into open-world game missions on a real map.',
    description:
      'One Canvas 2D renderer draws the live preview, the PNG export and each invite link\'s preview picture from the same pure, tested layout, on OpenStreetMap data styled with MapLibre. A Cloudflare Worker stores invites in D1, writes per-invite Open Graph tags with HTMLRewriter and answers broken links with real 404s. Every pull request gets its own preview with its own database; the design was worked out over 20+ rounds on a design canvas.',
    tech: [
      'TypeScript',
      'React 19',
      'Canvas',
      'MapLibre',
      'Cloudflare Workers',
      'D1'
    ],
    links: [
      { label: 'Live', href: 'https://mission-creep.tiberiusgh.com' },
      { label: 'GitHub', href: 'https://github.com/TiberiusGh/mission-creep' }
    ],
    nameStyle: 'sunset'
  },
  {
    name: 'Tiny Kalmar',
    tagline:
      'Walk around a tiny-planet version of Kalmar and Öland in your browser, with friends.',
    description:
      "A multiplayer three.js game with quests, townsfolk, boats, a ferry and seasons that follow the calendar. Toon rendering with three-band shading, screen-space outlines and a tilt-shift intro camera; the town and Öland are generated in code on OpenStreetMap coastlines and streets, with gravity pointing to the planet's centre and three-mesh-bvh collisions. A small WebSocket relay with a compact binary protocol lets up to 15 players per room walk, sit, row and emote together. Built in about two and a half weeks as an experiment with several Claude Code agents working in parallel from a shared brief, kept in check by the test suite.",
    tech: ['TypeScript', 'three.js', 'WebSockets', 'Vite', 'Docker'],
    links: [
      { label: 'Live', href: 'https://kalmar.tiberiusgh.com' },
      { label: 'GitHub', href: 'https://github.com/TiberiusGh/tiny-kalmar' }
    ]
  },
  {
    name: 'Screams',
    tagline:
      'Live room loudness from a newborn through ESP32 — no raw audio stored.',
    description:
      'An ESP32-H2 samples a microphone at ~2 kHz and reduces it to one RMS value per second before publishing over MQTT — so the database holds a loudness curve, not reconstructible audio. Telegraf, InfluxDB 3 and Grafana run in Docker on a homeserver; Caddy fronts the dashboard with Cloudflare Access gating owner-only paths for an MQTT-over-WebSocket buzz button.',
    tech: ['C', 'ESP32', 'MQTT', 'InfluxDB', 'Grafana', 'Docker'],
    links: [
      { label: 'Live', href: 'https://screams.tiberiusgh.com' },
      { label: 'GitHub', href: 'https://github.com/TiberiusGh/1dv027-iot' }
    ]
  },
  {
    name: 'Medistat',
    tagline:
      "Personal medication tracking, enriched with Sweden's national prescription statistics.",
    description:
      'Full-stack GraphQL platform over ~46 million rows of open prescription data from Socialstyrelsen. NestJS + Apollo API, a hand-built React 19 dashboard with SVG visualisations (no chart library), Python ETL, GitHub-OAuth-with-PKCE login. Self-hosted behind a Cloudflare tunnel with CI/CD, smoke tests and automatic rollback via GitHub Actions.',
    tech: [
      'TypeScript',
      'NestJS',
      'Apollo',
      'React 19',
      'PostgreSQL',
      'Python',
      'Docker'
    ],
    links: [
      { label: 'Live', href: 'https://medistat.tiberiusgh.com' },
      { label: 'Docs', href: 'https://medistat.tiberiusgh.com/docs/' },
      { label: 'GitHub', href: 'https://github.com/Medistat-Tiberiusgh' }
    ]
  },
  {
    name: 'Memora',
    tagline:
      'Flashcard app with vanilla Web Components and multi-provider auth.',
    description:
      'A flashcard SPA built entirely with native Web Components and Shadow DOM — no framework. Multi-provider Firebase Auth (Google, GitHub, Facebook) with account linking, public and private collections, and Docker-packaged frontend + backend.',
    tech: ['JavaScript', 'Web Components', 'Firebase', 'Vite', 'Docker'],
    links: [
      { label: 'Live', href: 'https://memora.tiberiusgh.com' },
      { label: 'GitHub', href: 'https://github.com/Memora-Tiberiusgh' }
    ]
  },
  {
    name: 'Magic Wand',
    tagline: 'Wave-controlled smart-plug IoT — spouse-approved.',
    description:
      'A battery-powered ESP32-C3 wand that toggles Tuya smart plugs over ESP-NOW in under 200 ms. Hardware-interrupt motion detection on the MPU-6050 keeps the wand asleep at 5–10 µA until you wave it. A USB-serial receiver forwards commands to a Python homeserver that handles scheduling and debouncing. My first soldering project.',
    tech: ['C++', 'ESP32', 'PlatformIO', 'Python', 'Docker'],
    links: [
      { label: 'GitHub', href: 'https://github.com/TiberiusGh/magic-wand' }
    ]
  },
  {
    name: 'Personal Web Desktop',
    tagline: 'macOS-inspired desktop environment in the browser.',
    description:
      'A single-page app where draggable, stackable windows host mini-applications (memory game, WebSocket chat, trivia quiz). Built entirely from custom elements with lazy-loaded modules, offline support via a service worker, and PWA installability.',
    tech: ['JavaScript', 'Web Components', 'WebSockets', 'Service Worker'],
    links: [
      { label: 'Live', href: 'https://pwd.tiberiusgh.com' },
      {
        label: 'GitHub',
        href: 'https://github.com/TiberiusGh/Personal-Web-Desktop-PWD'
      }
    ]
  },
  {
    name: 'CRUD Snippets',
    tagline: 'Code-snippet manager with session auth.',
    description:
      'Express + MongoDB app for managing code snippets with full CRUD, session-based auth, owner-only edit and delete, and private-snippet support. Runs in Docker alongside MongoDB via compose.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Docker'],
    links: [
      { label: 'Live', href: 'https://crud.tiberiusgh.com' },
      { label: 'GitHub', href: 'https://github.com/TiberiusGh/crud' }
    ]
  }
]

export const contactLinks: ContactLink[] = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'email' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
  { label: 'GitHub', href: profile.github, icon: 'github' }
]
