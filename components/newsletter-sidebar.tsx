import { NewsletterWidget } from "./newsletter-widget"
import { PopularPostsWidget } from "./popular-posts-widget"
import { CategoriesWidget } from "./categories-widget"
import { SocialFollowWidget } from "./social-follow-widget"

export function NewsletterSidebar() {
  return (
    <aside className="flex flex-col gap-8">
      <NewsletterWidget />
      <PopularPostsWidget />
      <CategoriesWidget />
      <SocialFollowWidget />
    </aside>
  )
}