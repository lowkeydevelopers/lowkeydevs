/**
 * Central configuration file for Lowkeydevs.
 *
 * Replace the placeholder contact email, social URLs, portfolio items,
 * testimonials, and pricing details here. Every component reads from
 * this file so no copy is duplicated across templates.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'instagram' | 'x' | 'linkedin';
  label: string;
  /** Leave empty until the official profile URL is ready. */
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  /** Solid placeholder color until final project imagery is supplied. */
  placeholderColor: string;
  /** Optional external link or case study URL. Leave empty for static placeholder. */
  href?: string;
  featured?: boolean;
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
  /**
   * PLACEHOLDER EMAIL ADDRESS:
   * Replace this single value with the live studio inbox before launch.
   * All mailto buttons across navigation, hero, pricing, and footer inherit it.
   */
  contactEmail: 'hello@lowkeydevs.com',
  siteUrl: 'https://lowkeydevs.com',
  meta: {
    title: 'Lowkeydevs | Websites and custom software',
    description:
      'Independent web development agency designing and building websites and custom software around the way your business works.',
    ogLocale: 'en_IN',
  },
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ] satisfies NavItem[],
  socials: [
    { id: 'instagram', label: 'Instagram', url: '' },
    { id: 'x', label: 'X', url: '' },
    { id: 'linkedin', label: 'LinkedIn', url: '' },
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

export const WORK_CONTENT = {
  heading: 'Selected work',
  caption: 'A few recent projects',
  projects: [
    {
      id: 'project-1',
      title: 'Lorem ipsum',
      description: 'Lorem ipsum dolor sit amet.',
      placeholderColor: '#BDB3AB',
      featured: true,
    },
    {
      id: 'project-2',
      title: 'Dolor sit amet',
      description: 'Lorem ipsum dolor sit amet.',
      placeholderColor: '#996B5B',
    },
    {
      id: 'project-3',
      title: 'Consectetur',
      description: 'Lorem ipsum dolor sit amet.',
      placeholderColor: '#57434A',
    },
  ] as ProjectItem[],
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
        'Single-page website',
        'Mobile-friendly design',
        'Email contact link',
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
        'Custom multi-page design',
        'Responsive development',
        'Contact form integration',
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
        'Project scoping',
        'Custom tools and integrations',
        'Quote based on your brief',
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
      quote:
        '“Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco.”',
      author: 'Lorem ipsum',
      role: 'Dolor sit amet',
    },
    {
      quote:
        '“Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur.”',
      author: 'Consectetur adipiscing',
      role: 'Sed do eiusmod',
    },
    {
      quote:
        '“Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam nisi ut aliquid.”',
      author: 'Tempor incididunt',
      role: 'Labore et dolore',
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
  ctaLabel: 'Email us',
  ctaSubject: 'Project enquiry for Lowkeydevs',
};
