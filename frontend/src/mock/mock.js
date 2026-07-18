// Collins Victor — Premium portfolio data

export const IDENTITY = {
  name: 'Collins Victor',
  role: 'Digital Strategy Professional',
  headline: 'Creating digital experiences through design, data, and storytelling.',
  sub:
    'I combine UX design, data analysis, marketing strategy and visual storytelling to build digital experiences that connect with people — and move the numbers.',
  location: 'Lagos, Nigeria — Available worldwide',
  email: 'pro.collinsv@gmail.com',
  linkedin: 'linkedin.com/in/collins-infopro',
  status: 'Available for new work — Q3 2025',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/#services' },
  { label: 'Process', to: '/#process' },
  { label: 'About', to: '/about' },
  { label: 'Journal', to: '/journal' },
];

// LaguPay real phone screens — provided by the client
export const LAGUPAY_SCREENS = {
  dashboard: 'https://customer-assets-agu9un31.emergentagent.net/job_placeholder-hub-1/artifacts/kas81j4i_739A047D-B1A3-41A8-9FED-6A737AD6C446.PNG',
  signIn: 'https://customer-assets-agu9un31.emergentagent.net/job_placeholder-hub-1/artifacts/6sdni2l9_81B5BD8E-7CFB-41A7-80DA-580177761055.PNG',
  password: 'https://customer-assets-agu9un31.emergentagent.net/job_placeholder-hub-1/artifacts/3weja3kb_4EFBF17D-FC4D-4187-8D26-295ECD9B175E.PNG',
  cards: 'https://customer-assets-agu9un31.emergentagent.net/job_placeholder-hub-1/artifacts/jlautlm0_3F9FECDD-653B-4BB5-9A80-9EEB75FD9740.PNG',
  splash: 'https://customer-assets-agu9un31.emergentagent.net/job_placeholder-hub-1/artifacts/68gm0bhz_1F683A79-6FFD-4FBB-8F09-EA5CFAF518BD.PNG',
};

export const CREDIBILITY = [
  { label: 'Silverbird TV', kind: 'client' },
  { label: 'Music Africa TV', kind: 'client' },
  { label: 'Goldbridge', kind: 'client' },
  { label: 'The Honest Bunch', kind: 'client' },
  { label: 'Teo Inspiro', kind: 'client' },
  { label: 'Path Tech', kind: 'client' },
  { label: 'LaguPay', kind: 'client' },
];

export const HIGHLIGHTS = [
  { value: '9+', label: 'Years across design, data & media' },
  { value: '80+', label: 'Projects shipped worldwide' },
  { value: '4', label: 'Disciplines, one operator' },
  { value: 'Google', label: 'Certified UX / UI — 2024' },
];

export const FEATURED_WORK = [
  {
    id: 'lagupay',
    title: 'LaguPay',
    subtitle: 'Move money. Level up.',
    category: 'UX / UI Design — Digital Product',
    year: '2024',
    color: '#F7A13B',
    variant: 'phones',
    images: [],
    problem: 'Users abandoned onboarding due to trust gaps and confusing flows.',
    solution: 'A dark, confident brand paired with progressive disclosure and clean money flows.',
    result: '+42% onboarding completion — 4.8 store rating — -38% support tickets.',
  },
  {
    id: 'loopdesk',
    title: 'Loopdesk Analytics',
    subtitle: 'Revenue intelligence, in one glance.',
    category: 'Data Analysis — Dashboard Design',
    year: '2024',
    color: '#6C4CF1',
    variant: 'phones-dark',
    images: ['/projects/loopdesk/01.png','/projects/loopdesk/02.png','/projects/loopdesk/03.png'],
    problem: 'Ops teams pulled numbers from 6 tools with no single source of truth.',
    solution: 'A unified mobile-first analytics experience that surfaces churn risk, MRR and channel health.',
    result: '$1.52M ARR pipeline surfaced — 31% reduction in churn risk.',
  },
  {
    id: 'halo',
    title: 'Halo Marketing',
    subtitle: 'Content that converts.',
    category: 'Social Media — Marketing Strategy',
    year: '2024',
    color: '#F7A13B',
    variant: 'phones-warm',
    images: ['/projects/halo/01.png','/projects/halo/02.png','/projects/halo/03.png'],
    problem: 'Fragmented content across channels with no clear performance narrative.',
    solution: 'Editorial calendar, brand systems and paid + organic playbooks — designed and shipped.',
    result: '+23.5% revenue growth — +18% ROI improvement — 3× engagement.',
  },
  {
    id: 'quallo',
    title: 'Quallo',
    subtitle: 'Banking made for everyone.',
    category: 'UX Research — Inclusive Banking',
    year: '2024',
    color: '#0A0A0A',
    variant: 'phones-mono',
    images: ['/projects/quallo/01.jpg','/projects/quallo/02.jpg','/projects/quallo/03.jpg'],
    problem: 'Traditional Nigerian banking failed unbanked, informal and low-literacy users.',
    solution: 'A 7-document UX research system for an inclusive Nigerian digital bank.',
    result: '7 research artifacts — 5 personas — 8 primary flows — production-ready.',
  },
  {
    id: 'shukrentals',
    title: 'ShukRentals',
    subtitle: 'Trust once. Rent anything.',
    category: 'Product Design — Marketplace',
    year: '2024',
    color: '#6C4CF1',
    variant: 'artifact',
    images: ['/projects/shukrentals/overview.jpg','/projects/shukrentals/system.jpg','/projects/shukrentals/dashboard.jpg'],
    problem: 'Rental marketplaces suffered from broken trust loops and category chaos.',
    solution: 'A 4-document product design system for a multi-category rental marketplace with trust-first flows.',
    result: '4 artifacts — cross-category trust journey — measurable success dashboard.',
  },
  {
    id: 'bodygoal',
    title: 'BodyGoal',
    subtitle: 'Compassion-first wellness.',
    category: 'Product Design — Wellness',
    year: '2024',
    color: '#F7A13B',
    variant: 'artifact-warm',
    images: ['/projects/bodygoal/overview.jpg','/projects/bodygoal/brand.jpg','/projects/bodygoal/personas.jpg'],
    problem: 'Wellness apps punish users with streaks, calorie shame and militant tone.',
    solution: 'A compassion-first wellness platform uniting movement, food, sleep and mind — 3 documents. No guilt, no extremes.',
    result: '3 artifacts — 4 pillars of wellness — humane experience system.',
  },
  {
    id: 'lens',
    title: 'Through the Lens',
    subtitle: 'Photography & cinematography.',
    category: 'Visual Storytelling',
    year: '2016 — 2025',
    color: '#F7A13B',
    variant: 'editorial',
    images: [],
    problem: 'Broadcast and brand clients needed cinematic content at speed.',
    solution: 'End-to-end direction, colour and post — from Silverbird deadlines to indie shorts.',
    result: '9 years, 80+ productions, one lens.',
  },
];

export const HALO_SCREENS = ['/projects/halo/01.png','/projects/halo/02.png','/projects/halo/03.png','/projects/halo/04.png','/projects/halo/05.png','/projects/halo/06.png','/projects/halo/07.png','/projects/halo/08.png','/projects/halo/09.png'];
export const LOOPDESK_SCREENS = ['/projects/loopdesk/01.png','/projects/loopdesk/02.png','/projects/loopdesk/03.png','/projects/loopdesk/04.png','/projects/loopdesk/05.png','/projects/loopdesk/06.png','/projects/loopdesk/07.png','/projects/loopdesk/08.png','/projects/loopdesk/09.png','/projects/loopdesk/10.png'];
export const QUALLO_SCREENS = ['/projects/quallo/01.jpg','/projects/quallo/02.jpg','/projects/quallo/03.jpg','/projects/quallo/04.jpg'];
export const QUALLO_DOCS = ['/projects/quallo/overview.jpg','/projects/quallo/brand.jpg','/projects/quallo/personas.jpg'];
export const BODYGOAL_DOCS = ['/projects/bodygoal/overview.jpg','/projects/bodygoal/brand.jpg','/projects/bodygoal/personas.jpg'];
export const SHUKR_DOCS = ['/projects/shukrentals/overview.jpg','/projects/shukrentals/brand.jpg','/projects/shukrentals/system.jpg','/projects/shukrentals/dashboard.jpg'];

export const LAGUPAY_STATS = [
  { value: '+42%', label: 'Onboarding completion' },
  { value: '-38%', label: 'Support tickets' },
  { value: '4.8', label: 'Store rating' },
  { value: '12wk', label: 'Design → Ship' },
];

export const LAGUPAY_STORY = [
  { step: 'Challenge', body: 'Users abandoned onboarding due to trust gaps, unclear fees and confusing money flows.' },
  { step: 'Research', body: 'Interviews with 22 users, tree-testing on flows and heuristic reviews of 5 competitors.' },
  { step: 'Design', body: 'A confident dark brand, progressive disclosure onboarding, and a card system that scales.' },
  { step: 'Ship', body: 'Component library, motion spec and hand-off with weekly reviews with engineering.' },
  { step: 'Measure', body: 'A/B tests moved onboarding +42% and reduced support tickets by 38%.' },
];

export const SERVICES = [
  {
    icon: 'chart',
    title: 'Data Analysis & Research',
    tag: 'Research',
    items: ['User research', 'Data analytics', 'Dashboards & KPIs', 'Insight reporting', 'Data quality audits', 'Business analysis'],
  },
  {
    icon: 'layout',
    title: 'UX / UI Design & Research',
    tag: 'Design',
    items: ['User research', 'Wireframes & flows', 'Interface design', 'Prototyping', 'Design systems', 'Accessibility'],
  },
  {
    icon: 'megaphone',
    title: 'Social Media & Marketing',
    tag: 'Growth',
    items: ['Content strategy', 'Campaign planning', 'Community management', 'Growth analytics', 'Paid & organic', 'Brand strategy'],
  },
  {
    icon: 'camera',
    title: 'Cinematography & Creative',
    tag: 'Media',
    items: ['Photography', 'Video editing', 'Cinematography', 'Creative direction', 'Colour & post', 'Visual storytelling'],
  },
];

export const TOOLS = [
  { group: 'Design', items: ['Figma', 'Framer', 'Sketch', 'Adobe XD', 'Notion', 'Principle'] },
  { group: 'Analytics', items: ['Excel / Sheets', 'SQL', 'Python', 'Tableau', 'Looker Studio', 'Mixpanel'] },
  { group: 'Marketing', items: ['Meta Ads', 'Google Ads', 'HubSpot', 'Buffer', 'Hootsuite', 'GA4'] },
  { group: 'Creative', items: ['Premiere Pro', 'DaVinci Resolve', 'Photoshop', 'Lightroom', 'After Effects', 'Audition'] },
];

export const PROCESS = [
  { no: '01', title: 'Research', body: 'Understanding users, audiences, markets and opportunities. Interviews, analytics, competitive review.' },
  { no: '02', title: 'Create', body: 'Designing experiences, visuals and digital solutions that translate insight into intent.' },
  { no: '03', title: 'Execute', body: 'Launching campaigns, content and creative projects with engineering, partners and platforms.' },
  { no: '04', title: 'Measure', body: 'Using data and insights to close the loop — what shipped, what worked, what to try next.' },
];

export const EXPERIENCE = [
  { period: '2025 — Now', role: 'Social Media Manager', place: 'Freelance — Global Clients' },
  { period: '2024 — Now', role: 'Digital Marketing & Content Producer', place: 'Private Commercial Studio (Remote)' },
  { period: '2024 — Now', role: 'Data Research Analyst', place: 'Goldbridge Business Solution Ltd' },
  { period: '2023 — 2024', role: 'Social Media Assistant', place: 'The Honest Bunch Podcast' },
  { period: '2021 — 2022', role: 'Photographer & Retoucher', place: 'Teo Inspiro Media' },
  { period: '2016 — 2019', role: 'Cinematographer & Video Editor', place: 'Music Africa TV / Silverbird Television' },
];

export const CERTS = [
  'Google UX / UI Design Professional Certificate — Coursera',
  'Sound Design & Cinematography — TAFTA Film & TV Academy',
  'Data Analytics (In Progress) — TS Academy UK',
  'HND Computer Science — Abia State Polytechnic',
];

export const JOURNAL = [
  { slug: 'ux-research', title: 'Research is the shortest path to a good product.', excerpt: 'Why interviews and lightweight tests still beat opinion in a room.', tag: 'UX RESEARCH', date: 'Jun 2025', read: '5 min', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&q=80' },
  { slug: 'data-insight', title: 'From dashboards to decisions.', excerpt: 'How to turn analytics into narratives leadership can act on.', tag: 'DATA', date: 'May 2025', read: '6 min', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80' },
  { slug: 'creative-process', title: 'The camera is a computer now.', excerpt: 'Notes on shooting film in the age of generative tools.', tag: 'CREATIVE', date: 'Apr 2025', read: '7 min', image: 'https://images.unsplash.com/photo-1636690581110-a512fed05fd3?w=1000&q=80' },
];
