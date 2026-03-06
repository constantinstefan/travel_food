import Image from "next/image"
import Link from "next/link"
import { BookOpen, Clock } from "lucide-react"

export type ReadNextPost = {
  title: string
  slug: string
  date: string
  readTime: number
  image: string
  category: string
}

type ReadNextWidgetProps = {
  posts: ReadNextPost[]
}

export function ReadNextWidget({ posts }: ReadNextWidgetProps) {
  return (
    <div className="rounded-sm border border-border bg-card p-6">
      <div className="flex items-center gap-2 mb-5">
        <BookOpen className="h-4 w-4 text-accent" />
        <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">
          Read Next
        </h3>
      </div>

      <div className="flex flex-col gap-4">
        {posts.map((post, i) => (
          <Link
            key={i}
            href={`/blog/${post.slug}`}
            className="group flex items-start gap-3"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-sm">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent">
                {post.category}
              </span>
              <h4 className="text-sm font-semibold text-foreground leading-snug group-hover:text-accent transition-colors line-clamp-2 mt-0.5">
                {post.title}
              </h4>
              <div className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                <Clock className="h-2.5 w-2.5" />
                <span>{post.readTime} Min Read</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
