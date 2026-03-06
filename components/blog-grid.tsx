"use client"

import { BlogCard } from "@/components/blog-card"
import { NewsletterSidebar } from "@/components/newsletter-sidebar"

interface Post {
  id: number;
  title: string;
  slug: string;
  image: string;
  category: string;
  date: string;
  readTime: number;
  author: {
    name: string;
    avatar: string;
  };
  content: string;
}

interface BlogGridProps {
  posts: Post[];
}

export function BlogGrid({ posts }: BlogGridProps) {
  const featuredPost = posts[0];
  const otherPosts = posts.slice(1);

  return (
    <section className="mx-auto max-w-[1400px] px-6 py-10 lg:px-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left column - first post */}
        <div className="lg:col-span-4">
          {featuredPost && <BlogCard {...featuredPost} featured />}
        </div>

        {/* Middle column - remaining posts */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          {otherPosts.map((post) => (
            <BlogCard key={post.id} {...post} />
          ))}
        </div>

        {/* Right column - newsletter */}
        <div className="lg:col-span-4">
          <NewsletterSidebar />
        </div>
      </div>
    </section>
  )
}
