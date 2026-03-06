import { NewsletterWidget } from "@/components/newsletter-widget"
import { CategoriesWidget } from "@/components/categories-widget"
import { SocialFollowWidget } from "@/components/social-follow-widget"
import { ReadNextWidget, type ReadNextPost } from "@/components/read-next-widget"

type PostSidebarProps = {
  readNextPosts: ReadNextPost[]
}

export function PostSidebar({ readNextPosts }: PostSidebarProps) {
  return (
    <aside className="flex flex-col gap-8">
      <ReadNextWidget posts={readNextPosts} />
      <NewsletterWidget />
      <CategoriesWidget />
      <SocialFollowWidget />
    </aside>
  )
}
