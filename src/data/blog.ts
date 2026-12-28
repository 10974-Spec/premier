export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  date: string;
  author: string;
  coverUrl?: string | null;
  published?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "leadership-in-africa",
    slug: "leadership-in-africa",
    title: "The Future of Leadership in Africa's Growing Economies",
    excerpt: "Exploring how emerging markets demand a new breed of adaptive, culturally intelligent leaders who can navigate complexity.",
    body: "Exploring how emerging markets demand a new breed of adaptive, culturally intelligent leaders who can navigate complexity.",
    category: "Leadership",
    date: "2026-03-15",
    author: "Churchill Okore",
    published: true,
  },
  {
    id: "organizational-transformation",
    slug: "organizational-transformation",
    title: "5 Strategies for Successful Organizational Transformation",
    excerpt: "Key frameworks and actionable steps to guide your organization through meaningful, lasting change.",
    body: "Key frameworks and actionable steps to guide your organization through meaningful, lasting change.",
    category: "Strategy",
    date: "2026-03-08",
    author: "GLC Team",
    published: true,
  },
  {
    id: "resilient-teams",
    slug: "resilient-teams",
    title: "Building Resilient Teams in Times of Uncertainty",
    excerpt: "How to foster psychological safety, adaptability, and high performance when the external environment is unpredictable.",
    body: "How to foster psychological safety, adaptability, and high performance when the external environment is unpredictable.",
    category: "Business Growth",
    date: "2026-02-28",
    author: "Churchill Okore",
    published: true,
  },
  {
    id: "culture-performance",
    slug: "culture-performance",
    title: "The Role of Culture in Driving Business Performance",
    excerpt: "Why corporate culture is not a soft metric — and how to measure and transform it for competitive advantage.",
    body: "Why corporate culture is not a soft metric — and how to measure and transform it for competitive advantage.",
    category: "Organizational Change",
    date: "2026-02-20",
    author: "GLC Team",
    published: true,
  },
  {
    id: "executive-coaching-roi",
    slug: "executive-coaching-roi",
    title: "Executive Coaching: ROI Beyond the Numbers",
    excerpt: "A deep dive into the tangible and intangible returns organizations experience through executive coaching programs.",
    body: "A deep dive into the tangible and intangible returns organizations experience through executive coaching programs.",
    category: "Leadership",
    date: "2026-02-10",
    author: "Churchill Okore",
    published: true,
  },
  {
    id: "government-change-management",
    slug: "government-change-management",
    title: "Navigating Change Management in Government Institutions",
    excerpt: "Unique challenges and proven approaches for driving transformation in the public sector.",
    body: "Unique challenges and proven approaches for driving transformation in the public sector.",
    category: "Strategy",
    date: "2026-01-30",
    author: "GLC Team",
    published: true,
  },
];