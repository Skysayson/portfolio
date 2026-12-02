// All site content, sourced from the Sayson Portfolio Figma design.

export const personalInfo = {
  name: 'Jonaz Juan Sayson',
  shortName: 'SAYSON',
  role: 'Full-Stack Developer',
  location: 'Philippines',
  email: 'jonazjuan.dev@gmail.com',
  resumeUrl: '#',
  socials: {
    github: 'https://github.com/skysayson',
    linkedin: 'https://www.linkedin.com/in/jonaz-sayson',
  },
}

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'GitHub', href: personalInfo.socials.github, external: true },
]

export const heroStats = [
  { value: '0 to 1', label: 'a beats marketplace I built from scratch, storefront to storage' },
  { value: 'Multiple domains', label: 'WordPress security & maintenance for client sites' },
  { value: '4 products', label: 'shipped across web, PWA, AI chat, and POS' },
]

export const projects = [
  {
    number: '01',
    title: 'HeatInc Beats',
    color: 'var(--color-card-yellow)',
    imageSide: 'left',
    role: 'Sole Engineer',
    context: { type: 'Personal', org: null },
    tagline: 'Artists upload, preview, and sell instrumentals.',
    description:
      'Sole engineer across storefront, backend, and storage. Waveform audio previews, cart, and artist dashboards. Audio in S3, cover art in Cloudinary, server-side rendering for SEO.',
    tags: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Shadcn UI', 'GSAP'],
    image: '/projects/heatinc.png',
    liveUrl: 'https://heatincbeats.com',
    githubUrl: 'https://github.com/skysayson',
  },
  {
    number: '02',
    title: 'Bonfire',
    color: 'var(--color-card-purple)',
    imageSide: 'right',
    role: 'Full-Stack Developer',
    context: { type: 'Client', org: 'Andstud.io' },
    tagline: 'AI chat-agent platform for businesses.',
    description:
      'Fixed and hardened five embeddable chat widgets, including consent-gated messaging and mobile touch behavior. Led a client migration and configured AI agents and knowledge bases.',
    tags: ['Next.js', 'TypeScript', 'Railway'],
    image: '/projects/bonfire.png',
    liveUrl: 'https://app.heybonfire.com',
    githubUrl: 'https://github.com/skysayson',
  },
  {
    number: '03',
    title: 'PermitEdge',
    color: 'var(--color-card-green)',
    imageSide: 'left',
    role: 'Full-Stack Developer',
    context: { type: 'Client', org: 'Andstud.io' },
    tagline: 'Safety-permit app that works without a connection.',
    description:
      'Offline-first PWA for field use. Implemented IndexedDB storage, audited the cloud sync pipeline, and built the permit-form experience with save-draft-on-exit and clearer sync status.',
    tags: ['PWA', 'IndexedDB', 'PowerSync', 'Supabase'],
    image: '/projects/permitedge.png',
    liveUrl: 'https://my.permitedge.app',
    githubUrl: 'https://github.com/skysayson',
  },
  {
    // TODO: Jonaz — confirm your ROLE and the TECH TAGS for Kita POS (copy below is from its live landing page).
    number: '04',
    title: 'Kita POS',
    color: 'var(--color-card-blue)',
    imageSide: 'right',
    role: 'Full-Stack Developer',
    context: { type: 'Personal', org: null },
    tagline: 'Sales and stock for small businesses.',
    description:
      'A mobile-first point-of-sale and inventory app for small shops — record every sale, track what’s running low, and see real profit from any phone or computer. Supports GCash, Maya, card, and cash, with no special equipment.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    image: '/projects/kitapos.png',
    liveUrl: 'https://kitapos.app',
    githubUrl: 'https://github.com/skysayson',
  },
]

export const experience = [
  {
    period: 'Jan 2026 – Present',
    role: 'Full-Stack Developer',
    org: 'Andstud.io · Contract, remote',
    description:
      'Owns features and fixes across client SaaS products and marketing sites. Fixed and hardened five embeddable chat widgets, led a client account migration, and built offline storage for a safety-permit PWA.',
  },
  {
    period: 'Sep 2025 – Present',
    role: 'Software Engineer',
    org: 'Heat Inc.',
    description:
      'Sole engineer on a beats marketplace. Built the storefront, artist dashboards, and audio waveform previews, and designed the storage setup (S3 for audio, Cloudinary for cover art) to keep playback fast and delivery costs low.',
  },
  {
    period: 'Sep 2025 – Present',
    role: 'Software QA Intern',
    org: 'GoGo IT Lab',
    description:
      'Wrote Cypress end-to-end tests for multiple features, researched how AI can streamline QA workflows, and contributed to an internal service connecting AI to company data.',
  },
]

export const education = [
  {
    period: 'Graduated Jul 2026',
    role: 'BS Computer Science',
    org: 'University of San Carlos',
    description: 'Engagement Officer for the Innovare competition guild.',
  },
]

export const aboutBio = [
  'I’m Jonaz, a full-stack developer and Computer Science graduate from the University of San Carlos. I like the full picture: the database, the API, and how a button feels on a phone.',
  'I use AI-assisted workflows like Claude Code to move faster without cutting corners.',
]

export const skillGroups = [
  { title: 'Frontend', items: 'React, Next.js, React Native, Expo, Tailwind CSS, Shadcn UI, GSAP' },
  { title: 'Backend', items: 'Node.js, Express, REST APIs, Webhooks, SSR' },
  { title: 'Data', items: 'PostgreSQL, MongoDB, MySQL, Supabase' },
  { title: 'Testing and tools', items: 'Cypress, Playwright, Git, GitHub, CI/CD, Claude Code' },
]

export const marqueeItems = [
  'FULL-STACK',
  'REACT',
  'NEXT.JS',
  'NODE.JS',
  'TYPESCRIPT',
  'PWA',
  'TESTING',
]
