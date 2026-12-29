export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'instagram' | 'x' | 'linkedin';
  label: string;
  /** Use the platform homepage until the official profile is ready. */
  url: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  tagline: string;
  features: string[];
  ctaLabel: string;
  emailSubject: string;
  featured?: boolean;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: 'Lowkeydevs',
  year: 2026,
  contactEmail: 'info@lowkeydevs.com',
  meta: {
    title: 'Lowkeydevs | Websites and custom software',
    description:
      'Independent web development agency designing and building websites and custom software around the way your business works.',
    ogLocale: 'en_IN',
  },
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '/about/' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ] satisfies NavItem[],
  socials: [
    { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/' },
    { id: 'x', label: 'X', url: 'https://x.com/' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/' },
  ] satisfies SocialLink[],
};

export function buildMailtoUrl(subject: string): string {
  const encoded = encodeURIComponent(subject);
  return `mailto:${SITE_CONFIG.contactEmail}?subject=${encoded}`;
}

export const HERO_CONTENT = {
  headlineLines: ['Your business.', 'Your kind of website.'],
  supportLines: [
    'We design and build websites and software',
    'around the way you work.',
  ],
  ctaLabel: 'Start a project',
  ctaSubject: 'Starting a project with Lowkeydevs',
  scrollHint: 'Scroll to discover',
};

export const SERVICES_CONTENT = {
  eyebrow: 'What we do',
  headingLinePrimary: 'From your first sketch',
  headingLineMuted: 'to the software behind it.',
  items: [
    {
      id: 'design',
      title: 'Design & branding',
      description: 'Brand identities, UI/UX and website redesigns that feel like you.',
    },
    {
      id: 'development',
      title: 'Web development',
      description: 'Landing pages, online stores and custom websites built from scratch.',
    },
    {
      id: 'software',
      title: 'Custom software',
      description: 'Internal tools and AI automations for the work you repeat every day.',
    },
  ],
  workflowSteps: [
    'New enquiry',
    'Create client record',
    'Send welcome email',
  ],
  colorSwatches: [
    { label: 'Warm ivory', hex: '#F3EEE9' },
    { label: 'Warm sunset', hex: '#D58C65' },
    { label: 'Dusty rose', hex: '#B78280' },
    { label: 'Muted wine', hex: '#572C36' },
    { label: 'Dark burgundy', hex: '#351D25' },
  ],
};

export const HOW_WE_WORK_CONTENT = {
  eyebrow: 'How we work',
  headingLines: ['Show us what’s', 'slowing you down.'],
  paragraphs: [
    'A booking that takes six emails. An order copied into three spreadsheets. A site you’ve outgrown.',
    'We’ll sketch a better way, put a working version in your hands, then refine it together.',
  ],
};

export const PRICING_CONTENT = {
  eyebrow: 'Pricing',
  heading: 'What it costs to start.',
  plans: [
    {
      id: 'quick-launch',
      name: 'Quick launch',
      price: '₹10,000',
      tagline: 'A simple way to get online.',
      features: [
        'One page for your services, story and contact details',
        'Layout adapted for phones and desktops',
        'Email links with a prefilled enquiry subject',
        'Page title and description for search results',
      ],
      ctaLabel: 'Start a project',
      emailSubject: 'Enquiry: Quick launch (₹10,000)',
    },
    {
      id: 'complete-build',
      name: 'Complete build',
      price: '₹25,000',
      tagline: 'A full website for your business.',
      features: [
        'Custom layouts for your main pages',
        'Responsive navigation and mobile layouts',
        'Contact form connected to your inbox',
        'Search titles, descriptions and sharing previews',
      ],
      ctaLabel: 'Start a project',
      emailSubject: 'Enquiry: Complete build (₹25,000)',
      featured: true,
    },
    {
      id: 'custom-software',
      name: 'Custom software',
      price: 'Let’s talk',
      tagline: 'For a workflow unique to your team.',
      features: [
        'A walkthrough of your current workflow',
        'A plan for tools, data and integrations',
        'A working version for your team to try',
        'Testing and handover tailored to your setup',
      ],
      ctaLabel: 'Discuss by email',
      emailSubject: 'Enquiry: Custom software project',
    },
  ] satisfies PricingPlan[],
};

export const TESTIMONIALS_CONTENT = {
  eyebrow: 'Client feedback',
  items: [
    {
      quote: '“The team completed the work on time. I’m happy with the result and how they worked with us.”',
      author: 'Dheeraj Goel',
      role: 'Mamta Collections',
    },
    {
      quote: '“I’m amazed by the Google Sheets integration. I don’t have to do the maths manually anymore.”',
      author: 'Ratan Singh',
      role: 'SSS',
    },
    {
      quote: '“The results portal runs smoothly even with 50 students logging in at once.”',
      author: 'Er. Nitish',
      role: 'SRGC',
    },
  ] satisfies TestimonialItem[],
};

export const FAQ_CONTENT = {
  headingLines: ['Common', 'questions.'],
  items: [
    {
      question: 'What do you need from us to get started?',
      answer:
        'A short note about your business, what the site or tool needs to do, and any references you like. If you already have copy, logos, or photos, send those along too; otherwise we can work out what is needed together.',
    },
    {
      question: 'How long does a website take?',
      answer:
        'It depends on the scope, the number of pages, and how quickly content and feedback come together. Once we read your brief, we will share a realistic schedule before anything starts.',
    },
    {
      question: 'Can you redesign our existing site?',
      answer:
        'Yes. We can rework how your current site looks and reads, rebuild it cleanly from scratch, and keep what already serves your visitors well.',
    },
    {
      question: 'Do you build online stores?',
      answer:
        'Yes. We build storefronts around your catalog, checkout needs, and how you handle orders day to day, scoped based on the brief.',
    },
    {
      question: 'What happens after launch?',
      answer:
        'We hand everything over cleanly so you own your site and know how to update it. If you need ongoing edits, new pages, or technical help later on, we can agree on that separately.',
    },
  ] satisfies FaqItem[],
};

export const CTA_FOOTER_CONTENT = {
  heading: 'Tell us what you’re working on.',
  ctaLabel: SITE_CONFIG.contactEmail,
  ctaSubject: 'Project enquiry for Lowkeydevs',
};
