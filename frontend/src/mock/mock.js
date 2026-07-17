// Mock data for Collins Victor Portfolio
export const NAV_LINKS = [
  { label: 'Work', to: '/work' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'About', to: '/about' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
];

export const TRUSTED_BY = [
  { name: 'Google', style: 'font-serif' },
  { name: 'Loopdesk', icon: 'infinity' },
  { name: 'Quallo', icon: 'q' },
  { name: 'Halo', icon: 'halo' },
  { name: 'LaguPay', icon: 'lp' },
];

export const HERO_CARDS = [
  {
    id: '01',
    brand: 'LaguPay',
    color: '#F0995C',
    title: 'Mobile banking',
    highlight: 'Made simple.',
    highlightColor: '#7C5CE6',
    tag: 'FINTECH APP',
    rotate: 'rotate-l-3',
    slug: 'lagupay',
  },
  {
    id: '02',
    brand: 'Halo Marketing',
    color: '#7C5CE6',
    title: 'Marketing analytics',
    highlight: 'That converts.',
    highlightColor: '#7C5CE6',
    tag: 'MARKETING ANALYTICS',
    rotate: 'rotate-r-3',
    slug: 'halo-marketing',
  },
  {
    id: '03',
    brand: 'Loopdesk',
    color: '#7C5CE6',
    title: 'Revenue intelligence',
    highlight: 'That drives decisions.',
    highlightColor: '#7C5CE6',
    tag: 'SAAS',
    rotate: 'rotate-l-3',
    slug: 'loopdesk',
  },
];

export const STATS = [
  { icon: 'dollar', value: '$1.52M+', label: 'Revenue Influenced', sub: 'Through Design & Data', color: '#7C5CE6' },
  { icon: 'flask', value: '15+', label: 'Products Designed', sub: 'Across Industries', color: '#F0995C' },
  { icon: 'user', value: '3+', label: 'Years of Experience', sub: 'Turning Ideas to Impact', color: '#7C5CE6' },
];

export const CASE_STUDIES = [
  {
    slug: 'lagupay',
    number: '01',
    tag: 'FINTECH',
    name: 'LaguPay',
    subtitle: 'Mobile Banking App',
    description:
      'A secure and intuitive mobile banking experience designed to help users manage money, make payments and grow financially.',
    chips: ['UI/UX Design', 'Product Design', '8 Weeks'],
    metrics: [
      { value: '+42%', label: 'Increase in Onboarding Completion' },
      { value: '$1.2M+', label: 'Revenue Impact' },
    ],
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1000&q=80',
    dark: true,
    accent: '#F0995C',
  },
  {
    slug: 'halo-marketing',
    number: '02',
    tag: 'MARKETING ANALYTICS',
    name: 'Halo Marketing',
    subtitle: 'Analytics Platform',
    description:
      'A data-driven analytics platform that helps marketing teams track performance, attribution and ROI in real time.',
    chips: ['Dashboard Design', 'Data Visualization', '10 Weeks'],
    metrics: [
      { value: '+23.5%', label: 'Increase in Total Revenue' },
      { value: '+18%', label: 'Improvement in ROI' },
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    dark: false,
    accent: '#7C5CE6',
  },
  {
    slug: 'loopdesk',
    number: '03',
    tag: 'SAAS',
    name: 'Loopdesk',
    subtitle: 'Revenue Intelligence',
    description:
      'A revenue intelligence platform that helps teams uncover insights and increase retention across the customer lifecycle.',
    chips: ['Product Strategy', 'SaaS Design', '12 Weeks'],
    metrics: [
      { value: '$1.52M', label: 'ARR Potential Identified' },
      { value: '+31%', label: 'Reduction in Churn Risk' },
    ],
    image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=1200&q=80',
    dark: false,
    accent: '#7C5CE6',
  },
];

export const SERVICES = [
  { icon: 'package', title: 'Product Design', desc: 'Designing digital products that solve real user problems and drive business value.' },
  { icon: 'monitor', title: 'UI/UX Design', desc: 'Creating intuitive, accessible and enjoyable experiences users love.' },
  { icon: 'sparkles', title: 'Design Systems', desc: 'Building scalable design systems and component libraries.' },
  { icon: 'bar-chart', title: 'Data Analysis', desc: 'Turning raw data into meaningful insights and design opportunities.' },
  { icon: 'layout-dashboard', title: 'Dashboard Design', desc: 'Designing dashboards that make data easy to read, understand and act on.' },
  { icon: 'wand', title: 'Prototyping', desc: 'Creating interactive prototypes that make ideas tangible and validate solutions.' },
];

export const EXPERTISE = [
  { label: 'Product Design', value: 90 },
  { label: 'UI/UX Design', value: 95 },
  { label: 'Data Analytics', value: 80 },
  { label: 'Design Systems', value: 85 },
  { label: 'Prototyping', value: 90 },
];

export const TOOLS = [
  { name: 'Figma', color: '#F24E1E', letter: 'F' },
  { name: 'Framer', color: '#0055FF', letter: 'Fr' },
  { name: 'Photoshop', color: '#31A8FF', letter: 'Ps' },
  { name: 'Illustrator', color: '#FF9A00', letter: 'Ai' },
  { name: 'Sketch', color: '#F7B500', letter: 'S' },
  { name: 'Notion', color: '#000000', letter: 'N' },
  { name: 'Webflow', color: '#4353FF', letter: 'W' },
  { name: 'Miro', color: '#FFD02F', letter: 'M' },
  { name: 'Zeplin', color: '#FDBD39', letter: 'Z' },
  { name: 'Principle', color: '#8A2BE2', letter: 'P' },
  { name: 'Adobe XD', color: '#FF61F6', letter: 'Xd' },
  { name: 'InVision', color: '#FF3366', letter: 'In' },
];

export const EXPERIENCE = [
  { period: '2023 — Present', title: 'Product Designer', company: 'Freelance', desc: 'Working with startups and agencies to design digital products that solve real problems and drive growth.' },
  { period: '2021 — 2023', title: 'UI/UX Designer', company: 'Creative Agency', desc: 'Designed and consulted web and mobile experiences for clients across finance, health and e-commerce.' },
  { period: '2020 — 2021', title: 'Junior Designer', company: 'DesignHub', desc: 'Supported product teams in creating wireframes, prototypes and design deliverables.' },
];

export const JOURNAL_POSTS = [
  {
    slug: 'design-systems-scale',
    title: 'Design Systems That Scale With Your Product',
    excerpt: 'How to design system components that improve consistency, speed and product quality.',
    date: 'May 2, 2024',
    read: '6 min read',
    image: 'https://images.unsplash.com/photo-1557682268-e3955ed5d83f?w=800&q=80',
  },
  {
    slug: 'data-driven-design',
    title: 'The Role of Data in Product Design',
    excerpt: 'Why the best design decisions are made when insight meets craft.',
    date: 'Apr 18, 2024',
    read: '5 min read',
    image: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800&q=80',
  },
  {
    slug: 'fintech-trust',
    title: 'How Design Fintech Apps Users Trust',
    excerpt: 'Design principles for building financial products that earn credibility.',
    date: 'Apr 4, 2024',
    read: '7 min read',
    image: 'https://images.pexels.com/photos/7130491/pexels-photo-7130491.jpeg?w=800',
  },
  {
    slug: 'insights-impact',
    title: 'From Insights to Impact: My Design Process',
    excerpt: 'A look inside how I go from research to shipping meaningful features.',
    date: 'Mar 20, 2024',
    read: '8 min read',
    image: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=800&q=80',
  },
];

export const CONTACT_INFO = {
  email: 'hello@collinsvictor.com',
  phone: '+234 812 123 4567',
  location: 'Lagos, Nigeria',
  availability: 'Open for new projects',
};

export const SOCIALS = ['linkedin', 'twitter', 'dribbble', 'behance', 'github'];

export const ABOUT_PORTRAIT = 'https://images.pexels.com/photos/15665459/pexels-photo-15665459.jpeg?w=900';
