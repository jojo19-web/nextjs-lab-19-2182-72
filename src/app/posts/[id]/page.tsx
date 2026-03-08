interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface PageProps {
  params: Promise<{ id: string }>;
}

const englishPosts: Post[] = [
  {
    id: 1,
    title: "The Future of Web Development",
    body: "Web development is constantly evolving. In this post, we explore the latest trends and technologies that are shaping the future of web applications. From AI integration to serverless architecture, discover what's next. The field is moving towards more efficient, scalable solutions that prioritize user experience and performance.",
    userId: 1,
  },
  {
    id: 2,
    title: "Getting Started with Next.js",
    body: "Next.js is a powerful React framework that makes building modern web applications easier. Learn the fundamentals of Next.js, including server components, static generation, and API routes. With built-in optimization and excellent developer experience, Next.js has become the go-to choice for many developers.",
    userId: 1,
  },
  {
    id: 3,
    title: "Understanding React Hooks",
    body: "React Hooks revolutionized the way we write functional components. In this comprehensive guide, we cover useState, useEffect, useContext, and custom hooks to help you master React. Hooks allow you to use state and other React features without writing class components.",
    userId: 2,
  },
  {
    id: 4,
    title: "Tailwind CSS Best Practices",
    body: "Tailwind CSS is a utility-first CSS framework that streamlines styling. Learn how to effectively use Tailwind to build beautiful, responsive user interfaces with less custom CSS. By composing utility classes, you can create complex designs without leaving your HTML.",
    userId: 2,
  },
  {
    id: 5,
    title: "Database Optimization Tips",
    body: "Database performance is critical for application success. This post covers indexing, query optimization, caching strategies, and best practices for maintaining efficient databases. Proper optimization can significantly improve your application's response time and user satisfaction.",
    userId: 3,
  },
  {
    id: 6,
    title: "API Design Principles",
    body: "Building robust APIs requires careful planning and design. Explore REST and GraphQL paradigms, authentication methods, rate limiting, and documentation strategies for professional APIs. A well-designed API is essential for successful integrations and third-party developers.",
    userId: 3,
  },
  {
    id: 7,
    title: "TypeScript for JavaScript Developers",
    body: "TypeScript adds static typing to JavaScript, catching errors at compile time. This guide helps JavaScript developers transition to TypeScript with practical examples and benefits. TypeScript improves code quality, enables better tooling, and makes refactoring safer.",
    userId: 4,
  },
  {
    id: 8,
    title: "Testing Strategies for Modern Apps",
    body: "Testing is essential for reliable software. Learn about unit testing, integration testing, end-to-end testing, and how to implement a comprehensive testing strategy for your applications. Good test coverage ensures your application works as expected and reduces bugs in production.",
    userId: 4,
  },
  {
    id: 9,
    title: "Cloud Deployment Best Practices",
    body: "Deploying applications to the cloud requires understanding deployment pipelines, containerization, and monitoring. This post covers Docker, Kubernetes, and cloud provider services. Cloud deployment enables scalability, reliability, and global distribution of your applications.",
    userId: 5,
  },
  {
    id: 10,
    title: "Building Progressive Web Apps",
    body: "Progressive Web Apps combine the best of web and mobile applications. Discover service workers, offline capabilities, push notifications, and how to create installable web experiences. PWAs provide app-like experiences directly from the browser without requiring app store downloads.",
    userId: 5,
  },
];

export default async function PostPage({ params }: PageProps) {
  const { id } = await params;
  const postId = parseInt(id);
  const post = englishPosts.find(p => p.id === postId);

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
        <a href="/posts" className="inline-block mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Back to Posts
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8">
      <div className="bg-gradient-to-br from-purple-900 to-black p-8 rounded-lg border-4 border-yellow-400 shadow-lg shadow-yellow-400/50">
        <h1 className="text-4xl font-black mb-6 text-yellow-400 uppercase tracking-wide">📜 {post.title}</h1>
        <div className="flex items-center mb-6 gap-3 border-b-2 border-yellow-400 pb-4">
          <span className="text-yellow-300 font-black">✍️ User ID:</span>
          <span className="text-yellow-400 font-black text-lg">{post.userId}</span>
        </div>
        <p className="text-lg leading-relaxed text-yellow-100 mb-8">{post.body}</p>
        <a href="/posts" className="inline-block px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-black rounded-lg hover:from-yellow-300 hover:to-yellow-400 border-2 border-yellow-600 transform hover:scale-110 transition-all uppercase tracking-wide">
          ← Back to Posts
        </a>
      </div>
    </div>
  );
}