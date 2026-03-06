import { BlogHeader } from "@/components/blog-header";
import { BlogFooter } from "@/components/blog-footer";
import { PostSidebar } from "@/components/post-sidebar";
import fs from "fs/promises";
import path from "path";
import Image from "next/image";
import { notFound } from "next/navigation";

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

/** Returns up to `count` random posts excluding the current slug */
function getRandomPosts(posts: Post[], excludeSlug: string, count = 3): Post[] {
  const filtered = posts.filter((p) => p.slug !== excludeSlug);
  return filtered.sort(() => Math.random() - 0.5).slice(0, count);
}

interface PostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: PostPageProps) {
  const resolvedParams = await params;
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const readNextPosts = getRandomPosts(posts, post.slug, 3);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <BlogHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-[1400px] px-6 py-10 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">

            {/* Article */}
            <article className="lg:col-span-8">
              <h1 className="text-4xl font-bold font-serif mb-4">{post.title}</h1>

              {/* Meta */}
              <div className="flex items-center gap-3 mb-6 text-sm text-muted-foreground">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  width={32}
                  height={32}
                  className="rounded-full object-cover"
                />
                <span>{post.author.name}</span>
                <span>·</span>
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime} min read</span>
              </div>

              <div className="relative aspect-[16/9] mb-8">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover rounded-sm"
                />
              </div>

              <div className="prose lg:prose-xl dark:prose-invert">
                <p>{post.content}</p>
              </div>
            </article>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <PostSidebar readNextPosts={readNextPosts} />
              </div>
            </div>

          </div>
        </div>
      </main>
      <BlogFooter />
    </div>
  );
}
