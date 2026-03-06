import Image from "next/image"
import Link from "next/link"
import { TrendingUp, Clock } from "lucide-react"

export type PopularPost = {
  title: string
  date: string
  readTime: string
  image: string
  category: string
}

const defaultPosts: PopularPost[] = [
  {
    title: "10 Must-Try Dishes on Your First Trip to Tokyo",
    date: "Oct 5, 2025",
    readTime: "6 Min Read",
    image: "/images/sushi-hero.jpg",
    category: "Food",
  },
  {
    title: "A Weekend in Kyoto: Temples, Tea, and Tranquility",
    date: "Sep 8, 2025",
    readTime: "5 Min Read",
    image: "/images/travel-post.jpg",
    category: "Travel",
  },
  {
    title: "Europe's Best-Kept Secret Art Galleries",
    date: "Aug 22, 2025",
    readTime: "4 Min Read",
    image: "/images/culture-post.jpg",
    category: "Culture",
  },
]

type PopularPostsWidgetProps = {
  posts?: PopularPost[]
}

export function PopularPostsWidget({ posts = defaultPosts }: PopularPostsWidgetProps) {
  return (
    <div className="rounded-sm border border-border bg-card p-6">
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp className="h-4 w-4 text-accent" />
        <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">
          Most Popular
        </h3>
      </div>

      <div className="flex flex-col gap-4">
        {posts.map((post, i) => (
          <Link key={i} href="#" className="group flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-foreground leading-snug group-hover:text-accent transition-colors line-clamp-2">
                {post.title}
              </h4>
              <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                <span>{post.date}</span>
                <span className="flex items-center gap-0.5">
                  <Clock className="h-2.5 w-2.5" />
                  {post.readTime}
                </span>
              </div>
            </div>
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm">
              <Image src={post.image} alt={post.title} fill className="object-cover" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
