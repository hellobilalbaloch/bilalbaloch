// The one list of blog posts, used by the blog page and the home section.
export interface PostMeta {
  id: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  coverSrc: string;
}

export const POSTS: PostMeta[] = [
  {
    id: "why-learn-things-outside-the-box",
    categoryLabel: "Exploration",
    title: "Why Learn Things That Don't Seem to Make Sense?",
    subtitle:
      "Keep your main work as the priority, and use your free time to explore outside the box.",
    excerpt:
      "As a student focused on math, physics, programming, security systems, and AI, why bother learning to cook? Exploration in your free time builds range without costing your priorities.",
    author: "Bilal Baloch",
    date: "1 January 2027",
    readTime: "2 min read",
    coverSrc:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "concepts-are-stronger",
    categoryLabel: "Learning",
    title: "Concepts Are Stronger: The Only Way You Should Study Anything",
    subtitle:
      "Why understanding the root idea outlasts cramming—and how memorization quietly fools us into thinking we know something.",
    excerpt:
      "When you memorize a formula or a definition, you borrow an answer. When you understand the concept, you can rebuild the answer from scratch whenever you need it.",
    author: "Bilal Baloch",
    date: "1 January 2027",
    readTime: "3 min read",
    coverSrc:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1400&q=80",
  },
];