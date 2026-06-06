import type { LucideIcon } from 'lucide-react'
import {
  Brain,
  Globe,
  Smartphone,
  Code2,
  Palette,
  GraduationCap,
  Cloud,
  ShieldCheck,
  BarChart3,
  PenTool,
} from 'lucide-react'

export type Service = {
  slug: string
  title: string
  description: string
  icon: LucideIcon
  features: string[]
  benefits: string[]
  priceFrom: string
}

export const services: Service[] = [
  {
    slug: 'ai-development',
    title: 'Artificial Intelligence Solutions',
    description:
      'Custom AI models, chatbots, and automation that turn your data into intelligent decisions.',
    icon: Brain,
    features: [
      'Custom LLM & RAG pipelines',
      'AI chatbots & virtual assistants',
      'Computer vision & NLP',
      'Workflow automation',
    ],
    benefits: [
      'Reduce manual workload',
      'Faster, data-driven decisions',
      'Personalized customer experiences',
    ],
    priceFrom: '$2,500',
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    description:
      'Blazing-fast, SEO-friendly websites and web apps built with modern frameworks.',
    icon: Globe,
    features: [
      'Next.js & React builds',
      'Headless CMS integration',
      'SEO & performance tuning',
      'E-commerce storefronts',
    ],
    benefits: ['Higher conversion rates', 'Better search ranking', 'Scalable architecture'],
    priceFrom: '$1,200',
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    description:
      'Native and cross-platform apps for iOS and Android with delightful UX.',
    icon: Smartphone,
    features: [
      'React Native & Flutter',
      'Offline-first experiences',
      'Push notifications',
      'App Store deployment',
    ],
    benefits: ['Reach mobile audiences', 'Engage users anywhere', 'One codebase, two platforms'],
    priceFrom: '$3,500',
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    description:
      'Robust, scalable software systems and APIs tailored to your business processes.',
    icon: Code2,
    features: [
      'Custom SaaS platforms',
      'API & microservices',
      'Database architecture',
      'Third-party integrations',
    ],
    benefits: ['Streamlined operations', 'Lower long-term costs', 'Future-proof systems'],
    priceFrom: '$4,000',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'Research-driven interfaces that are beautiful, intuitive, and accessible.',
    icon: Palette,
    features: [
      'User research & wireframes',
      'Interactive prototypes',
      'Design systems',
      'Usability testing',
    ],
    benefits: ['Increased engagement', 'Lower bounce rates', 'Consistent brand experience'],
    priceFrom: '$900',
  },
  {
    slug: 'educational-technology',
    title: 'Educational Technology',
    description:
      'Learning platforms, school systems, and e-learning tools that scale.',
    icon: GraduationCap,
    features: [
      'LMS platforms',
      'School management systems',
      'Interactive courses',
      'Assessment engines',
    ],
    benefits: ['Better learning outcomes', 'Automated administration', 'Remote-ready'],
    priceFrom: '$2,000',
  },
  {
    slug: 'cloud-solutions',
    title: 'Cloud Solutions',
    description:
      'Cloud migration, DevOps, and infrastructure that scales with demand.',
    icon: Cloud,
    features: [
      'Cloud migration',
      'CI/CD pipelines',
      'Serverless architecture',
      'Cost optimization',
    ],
    benefits: ['Elastic scalability', 'Reduced downtime', 'Pay for what you use'],
    priceFrom: '$1,800',
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    description:
      'Protect your business with audits, monitoring, and secure-by-design systems.',
    icon: ShieldCheck,
    features: [
      'Security audits',
      'Penetration testing',
      'Threat monitoring',
      'Compliance support',
    ],
    benefits: ['Protect sensitive data', 'Build customer trust', 'Avoid costly breaches'],
    priceFrom: '$2,200',
  },
  {
    slug: 'data-analytics',
    title: 'Data Analytics',
    description:
      'Dashboards and pipelines that surface insights from your raw data.',
    icon: BarChart3,
    features: [
      'BI dashboards',
      'Data warehousing',
      'Predictive analytics',
      'Real-time reporting',
    ],
    benefits: ['See trends early', 'Measure what matters', 'Confident decisions'],
    priceFrom: '$1,600',
  },
  {
    slug: 'graphics-design',
    title: 'Graphics Design',
    description:
      'Branding, logos, and visual assets that make your business unforgettable.',
    icon: PenTool,
    features: [
      'Brand identity',
      'Logo design',
      'Marketing assets',
      'Social media kits',
    ],
    benefits: ['Stand out visually', 'Consistent branding', 'Professional first impression'],
    priceFrom: '$600',
  },
]

export type Project = {
  slug: string
  title: string
  category: string
  description: string
  image: string
  technologies: string[]
  completedAt: string
  feedback: { quote: string; author: string }
}

export const projects: Project[] = [
  {
    slug: 'school-management-system',
    title: 'School Management System',
    category: 'EdTech',
    description:
      'A complete platform for managing students, staff, attendance, grades, and fee payments across multiple campuses.',
    image: '/projects/school-management.png',
    technologies: ['Next.js', 'PostgreSQL', 'Tailwind CSS', 'Node.js'],
    completedAt: 'March 2025',
    feedback: {
      quote:
        'Lumivex digitized our entire school in weeks. Admin work dropped by 60%.',
      author: 'Director, Brightfield Academy',
    },
  },
  {
    slug: 'ecommerce-website',
    title: 'E-Commerce Website',
    category: 'Web Development',
    description:
      'A high-converting online store with real-time inventory, secure checkout, and a powerful admin dashboard.',
    image: '/projects/ecommerce.png',
    technologies: ['Next.js', 'Stripe', 'Supabase', 'Tailwind CSS'],
    completedAt: 'January 2025',
    feedback: {
      quote: 'Our online sales doubled within the first quarter after launch.',
      author: 'Founder, Nova Retail',
    },
  },
  {
    slug: 'ai-chatbot',
    title: 'AI Customer Support Chatbot',
    category: 'Artificial Intelligence',
    description:
      'A retrieval-augmented AI assistant that resolves 80% of customer queries automatically, 24/7.',
    image: '/projects/ai-chatbot.png',
    technologies: ['AI SDK', 'OpenAI', 'Vector DB', 'Next.js'],
    completedAt: 'February 2025',
    feedback: {
      quote: 'Response times went from hours to seconds. Customers love it.',
      author: 'COO, Heliotech',
    },
  },
  {
    slug: 'financial-dashboard',
    title: 'Financial Dashboard',
    category: 'Data Analytics',
    description:
      'A real-time analytics dashboard visualizing revenue, cash flow, and forecasts for finance teams.',
    image: '/projects/financial-dashboard.png',
    technologies: ['React', 'Recharts', 'Node.js', 'PostgreSQL'],
    completedAt: 'December 2024',
    feedback: {
      quote: 'We finally see our numbers in real time. Game changer for planning.',
      author: 'CFO, Meridian Capital',
    },
  },
  {
    slug: 'university-portal',
    title: 'University Portal',
    category: 'EdTech',
    description:
      'A unified portal for course registration, results, e-learning, and student services for 20,000+ students.',
    image: '/projects/university-portal.png',
    technologies: ['Next.js', 'PostgreSQL', 'Better Auth', 'Tailwind CSS'],
    completedAt: 'November 2024',
    feedback: {
      quote: 'Robust, fast, and reliable even during peak registration weeks.',
      author: 'CIO, State University',
    },
  },
  {
    slug: 'logistics-tracker',
    title: 'Logistics Tracking App',
    category: 'Mobile App',
    description:
      'A cross-platform mobile app for real-time fleet tracking, route optimization, and delivery proof.',
    image: '/projects/logistics-tracker.png',
    technologies: ['React Native', 'Maps API', 'Node.js', 'Redis'],
    completedAt: 'October 2024',
    feedback: {
      quote: 'Deliveries are faster and our customers can track everything live.',
      author: 'Ops Lead, SwiftMove',
    },
  },
]

export type Testimonial = {
  quote: string
  author: string
  role: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Lumivex AI delivered our platform ahead of schedule and the quality exceeded every expectation. True partners in our growth.',
    author: 'Amara Okafor',
    role: 'CEO, Brightfield Academy',
    rating: 5,
  },
  {
    quote:
      'Their AI chatbot transformed our support operations. We resolve issues faster and our team can focus on what matters.',
    author: 'Daniel Reyes',
    role: 'COO, Heliotech',
    rating: 5,
  },
  {
    quote:
      'From design to deployment, the process was seamless. The team is responsive, skilled, and genuinely invested.',
    author: 'Sophia Lindqvist',
    role: 'Founder, Nova Retail',
    rating: 5,
  },
  {
    quote:
      'The financial dashboard they built gives us clarity we never had. Highly recommend Lumivex for any data project.',
    author: 'Marcus Bauer',
    role: 'CFO, Meridian Capital',
    rating: 5,
  },
]

export type WhyChoose = {
  title: string
  description: string
}

export const whyChoose: WhyChoose[] = [
  {
    title: 'Expert Team',
    description:
      'Seasoned engineers, designers, and AI specialists who have shipped products at scale.',
  },
  {
    title: 'Innovative Solutions',
    description:
      'We pair the latest technology with practical strategy to solve real business problems.',
  },
  {
    title: 'Affordable Pricing',
    description:
      'Transparent, flexible pricing that delivers premium value at every budget.',
  },
  {
    title: 'Fast Delivery',
    description:
      'Agile workflows and clear milestones get you to launch quickly without cutting corners.',
  },
  {
    title: '24/7 Support',
    description:
      'Round-the-clock support and monitoring so your products keep running smoothly.',
  },
]

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readTime: string
  image: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'future-of-generative-ai',
    title: 'The Future of Generative AI in Business',
    excerpt:
      'How generative AI is reshaping operations, customer experience, and product innovation across industries.',
    category: 'AI',
    author: 'Amara Okafor',
    date: 'May 28, 2025',
    readTime: '6 min read',
    image: '/blog/generative-ai.png',
  },
  {
    slug: 'scalable-software-architecture',
    title: 'Building Software That Scales From Day One',
    excerpt:
      'Architecture principles and patterns that keep your software fast and reliable as you grow.',
    category: 'Software Development',
    author: 'Daniel Reyes',
    date: 'May 14, 2025',
    readTime: '8 min read',
    image: '/blog/software-architecture.png',
  },
  {
    slug: 'tech-trends-2025',
    title: '7 Technology Trends Shaping 2025',
    excerpt:
      'From AI agents to edge computing, here are the trends every business leader should watch.',
    category: 'Technology Trends',
    author: 'Sophia Lindqvist',
    date: 'April 30, 2025',
    readTime: '5 min read',
    image: '/blog/tech-trends.png',
  },
  {
    slug: 'clean-code-practices',
    title: 'Clean Code Practices for Modern Teams',
    excerpt:
      'Practical habits that make codebases easier to read, maintain, and extend over time.',
    category: 'Programming',
    author: 'Marcus Bauer',
    date: 'April 18, 2025',
    readTime: '7 min read',
    image: '/blog/clean-code.png',
  },
  {
    slug: 'digital-transformation-guide',
    title: 'A Practical Guide to Digital Transformation',
    excerpt:
      'How to modernize legacy systems and processes without disrupting your business.',
    category: 'Business Technology',
    author: 'Amara Okafor',
    date: 'April 2, 2025',
    readTime: '9 min read',
    image: '/blog/digital-transformation.png',
  },
  {
    slug: 'cybersecurity-essentials',
    title: 'Cybersecurity Essentials for Startups',
    excerpt:
      'The security fundamentals every growing company needs to protect its data and customers.',
    category: 'Technology Trends',
    author: 'Daniel Reyes',
    date: 'March 21, 2025',
    readTime: '6 min read',
    image: '/blog/cybersecurity.png',
  },
]

export const blogCategories = [
  'All',
  'AI',
  'Software Development',
  'Technology Trends',
  'Programming',
  'Business Technology',
]
