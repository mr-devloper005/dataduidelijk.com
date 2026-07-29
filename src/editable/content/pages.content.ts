import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Helpful Articles, Smart Guides & Useful Knowledge',
      description: 'Explore expert articles, practical guides, and useful insights across topics that matter to you.',
      openGraphTitle: 'Helpful Articles, Smart Guides & Useful Knowledge',
      openGraphDescription: 'Discover expert articles, practical guides, and useful knowledge through a clean and focused reading experience.',
      keywords: ['knowledge platform', 'expert articles', 'guides', 'insights'],
    },
    hero: {
      badge: 'Knowledge. Connected.',
      title: ['Discover Expert Articles,', 'Guides & Insights'],
      description: 'Explore helpful articles, practical guides, and expert insights across topics that matter to you.',
      primaryCta: { label: 'Read latest articles', href: '/article' },
      secondaryCta: { label: 'Explore topics', href: '/image' },
      searchPlaceholder: 'Search articles, guides, and topics...',
      focusLabel: 'Focus',
      featureCardBadge: 'Featured content',
      featureCardTitle: 'Fresh articles and guides keep the homepage relevant and up to date.',
      featureCardDescription: 'Recent articles and insights stay at the center of the experience, helping you discover what matters most.',
    },
    intro: {
      badge: 'About the platform',
      title: 'A knowledge hub built for reading, learning, and discovering useful content.',
      paragraphs: [
        'Dataduidelijk brings together expert articles, practical guides, and structured knowledge so visitors can explore topics naturally and find what they need.',
        'Instead of scattering content across disconnected pages, the platform keeps articles, guides, and supporting resources connected in one place with consistent navigation and easier exploration.',
        'Whether you start with an article, a guide, a business listing, or a resource page, you can keep discovering related content without friction.',
      ],
      sideBadge: 'At a glance',
      sidePoints: [
        'Reading-first homepage with stronger emphasis on articles and expert content.',
        'Connected sections for articles, guides, listings, and supporting resources.',
        'Clean browsing rhythm designed to make exploration feel easier.',
        'Lightweight interactions that keep the experience fast and readable.',
      ],
      primaryLink: { label: 'Browse articles', href: '/article' },
      secondaryLink: { label: 'See guides', href: '/image' },
    },
    cta: {
      badge: 'Start exploring',
      title: 'Explore articles, guides, and resources through one connected experience.',
      description: 'Move between articles, guides, listings, and resources through one clear and focused knowledge platform.',
      primaryCta: { label: 'Browse Articles', href: '/article' },
      secondaryCta: { label: 'Contact Us', href: '/contact' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest posts in this section.',
    },
  },
  about: {
    badge: 'Our Story',
    title: 'About Dataduidelijk',
    description: `${slot4BrandConfig.siteName} is built to make expert articles, practical guides, and useful knowledge easy to find and enjoy in one unified experience.`,
    paragraphs: [
      'Instead of splitting content into disconnected pages, the platform keeps related articles, guides, and resources easy to navigate and understand.',
      'Whether you start with an article, listing, guide, or resource page, you can continue exploring without losing context.',
    ],
    values: [
      {
        title: 'Reading-first experience',
        description: 'We prioritize clarity, pacing, and structure so people can read, browse, and discover without noise.',
      },
      {
        title: 'Connected knowledge',
        description: 'Articles, guides, listings, resources, and profiles stay connected so discovery feels natural across the site.',
      },
      {
        title: 'Simple and trustworthy',
        description: 'We focus on clean navigation and clear page structure to help visitors find useful content faster.',
      },
    ],
  },
  contact: {
    eyebrow: `Contact ${slot4BrandConfig.siteName}`,
    title: 'Get in touch with our team.',
    description: 'Have a question, suggestion, or want to contribute? Send us a message and we will get back to you as soon as possible.',
    formTitle: 'Send a message',
  },

  search: {
    metadata: {
      title: 'Search',
      description: 'Search articles, guides, topics, and content across the site.',
    },
    hero: {
      badge: 'Search the archive',
      title: 'Find articles, guides, listings, and resources faster.',
      description: 'Use keywords, categories, and content types to discover posts from every active section of the site.',
      placeholder: 'Search by keyword, topic, category, or title',
    },
    resultsTitle: 'Latest searchable content',
  },
  create: {
    metadata: {
      title: 'Create',
      description: 'Create and submit new content for the site.',
    },
    locked: {
      badge: 'Creator access',
      title: 'Login to create new content.',
      description: 'Use your account to open the publishing workspace and create posts for the active sections of this site.',
    },
    hero: {
      badge: 'Publishing workspace',
      title: 'Create content for every active section.',
      description: 'Choose the content type, add details, and prepare a clean post with images, links, summary, and body content.',
    },
    formTitle: 'Content details',
    submitLabel: 'Submit content',
    successTitle: 'Content submitted successfully.',
  },
  auth: {
    login: {
      metadataDescription: 'Login page for this site.',
      badge: 'Member access',
      title: 'Welcome back to your account.',
      description: 'Login to continue browsing, managing submissions, and creating new content from your account.',
      formTitle: 'Login',
      submitLabel: 'Continue',
      noAccount: 'No account matched these details. Create an account first, then login.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Signup page for this site.',
      badge: 'Site access',
      title: 'Create your account and start contributing.',
      description: 'Create an account to access the publishing workspace, save details, and submit content through the site.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created successfully. Redirecting...',
      loginCta: 'Login',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related articles',
      fallbackTitle: 'Article details',
    },
    listing: {
      relatedTitle: 'Related listings',
      fallbackTitle: 'Listing details',
    },
    image: {
      relatedTitle: 'Related visuals',
      fallbackTitle: 'Image details',
    },
    profile: {
      relatedTitle: 'Suggested articles',
      fallbackDescription: 'Profile details will appear here once available.',
      visitButton: 'Visit Official Site',
    },
  },
} as const
