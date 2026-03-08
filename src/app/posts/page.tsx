import { Suspense } from 'react';
import SlowData from './SlowData';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

const englishPosts: Post[] = [
  {
    id: 1,
    title: "The Future of Web Development",
    body: "Web development is constantly evolving. In this post, we explore the latest trends and technologies that are shaping the future of web applications. From AI integration to serverless architecture, discover what's next.",
    userId: 1,
  },
  {
    id: 2,
    title: "Getting Started with Next.js",
    body: "Next.js is a powerful React framework that makes building modern web applications easier. Learn the fundamentals of Next.js, including server components, static generation, and API routes.",
    userId: 1,
  },
  {
    id: 3,
    title: "Understanding React Hooks",
    body: "React Hooks revolutionized the way we write functional components. In this comprehensive guide, we cover useState, useEffect, useContext, and custom hooks to help you master React.",
    userId: 2,
  },
  {
    id: 4,
    title: "Tailwind CSS Best Practices",
    body: "Tailwind CSS is a utility-first CSS framework that streamlines styling. Learn how to effectively use Tailwind to build beautiful, responsive user interfaces with less custom CSS.",
    userId: 2,
  },
  {
    id: 5,
    title: "Database Optimization Tips",
    body: "Database performance is critical for application success. This post covers indexing, query optimization, caching strategies, and best practices for maintaining efficient databases.",
    userId: 3,
  },
  {
    id: 6,
    title: "API Design Principles",
    body: "Building robust APIs requires careful planning and design. Explore REST and GraphQL paradigms, authentication methods, rate limiting, and documentation strategies for professional APIs.",
    userId: 3,
  },
  {
    id: 7,
    title: "TypeScript for JavaScript Developers",
    body: "TypeScript adds static typing to JavaScript, catching errors at compile time. This guide helps JavaScript developers transition to TypeScript with practical examples and benefits.",
    userId: 4,
  },
  {
    id: 8,
    title: "Testing Strategies for Modern Apps",
    body: "Testing is essential for reliable software. Learn about unit testing, integration testing, end-to-end testing, and how to implement a comprehensive testing strategy for your applications.",
    userId: 4,
  },
  {
    id: 9,
    title: "Cloud Deployment Best Practices",
    body: "Deploying applications to the cloud requires understanding deployment pipelines, containerization, and monitoring. This post covers Docker, Kubernetes, and cloud provider services.",
    userId: 5,
  },
  {
    id: 10,
    title: "Building Progressive Web Apps",
    body: "Progressive Web Apps combine the best of web and mobile applications. Discover service workers, offline capabilities, push notifications, and how to create installable web experiences.",
    userId: 5,
  },
];

export default async function PostsPage() {
  const firstTenPosts = englishPosts;

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-5xl font-black mb-12 text-yellow-400 text-center uppercase tracking-wider">⭐ KNOWLEDGE CHRONICLE ⭐</h1>
      <div className="grid gap-6">
        {firstTenPosts.map((post) => (
          <div key={post.id} className="p-6 bg-gradient-to-r from-purple-900 to-black rounded-lg border-4 border-yellow-400 shadow-lg hover:shadow-yellow-400/70 transition-all hover:scale-102">
            <h2 className="text-2xl font-black mb-3 text-yellow-400 uppercase tracking-wide">
              <a href={`/posts/${post.id}`} className="hover:text-yellow-300 transition-colors">
                📜 {post.title}
              </a>
            </h2>
            <p className="text-yellow-100">{post.body.substring(0, 100)}...</p>
            <div className="mt-3 text-sm text-yellow-300 font-bold">✍️ User ID: {post.userId}</div>
          </div>
        ))}
      </div>

      <Suspense fallback={<div className="p-6 bg-purple-900 rounded-lg mt-8 border-4 border-yellow-400 text-yellow-400 font-bold text-center animate-pulse">⏳ Loading mysterious powers...</div>}>
        <SlowData />
      </Suspense>
    </div>
  );
}