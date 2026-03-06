import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock } from "lucide-react"

interface BlogCardProps {
  title: string
  date: string
  readTime: number
  category: string
  image: string
  content: string
  slug: string
  featured?: boolean
}

export function BlogCard({
  title,
  date,
  readTime,
  category,
  image,
  content,
  slug,
  featured = false,
}: BlogCardProps) {
  const excerpt = content.substring(0, 100) + "..."
  const readTimeString = `${readTime} Min Read`

  return (
    <article className="group">
      <Link href={`/post/${slug}`} className="block">
        {featured && (
          <h2 className="text-lg font-bold text-foreground font-serif leading-snug mb-2 group-hover:text-accent transition-colors text-balance">
            {title}
          </h2>
        )}
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {readTimeString}
          </span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-sm mb-3">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded-sm bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">
            {category}
          </span>
        </div>
        {!featured && (
          <h2 className="text-base font-bold text-foreground font-serif leading-snug mb-2 group-hover:text-accent transition-colors text-balance">
            {title}
          </h2>
        )}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {excerpt}
        </p>
      </Link>
    </article>
  )
}
