import { BlogHeader } from "@/components/blog-header"
import { HeroCarousel } from "@/components/hero-carousel"
import { BlogGrid } from "@/components/blog-grid"
import { CtaSection } from "@/components/cta-section"
import { BlogFooter } from "@/components/blog-footer"
import fs from "fs/promises"
import path from "path"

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

async function getPosts(): Promise<Post[]> {
  const postsPath = path.join(process.cwd(), "data", "posts.json");
  const postsData = await fs.readFile(postsPath, "utf-8");
  return JSON.parse(postsData);
}

export default async function Home() {
  const posts = await getPosts()
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <BlogHeader />
      <main className="flex-1">
        <HeroCarousel />
        <BlogGrid posts={posts} />
        <CtaSection />
      </main>
      <BlogFooter />
    </div>
  )
}
