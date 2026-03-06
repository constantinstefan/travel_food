import Link from "next/link"

export type Category = {
  name: string
  count: number
}

const defaultCategories: Category[] = [
  { name: "Food and Recipes", count: 24 },
  { name: "Travel Guides", count: 18 },
  { name: "Culture", count: 12 },
  { name: "City Breaks", count: 15 },
  { name: "Hidden Gems", count: 9 },
  { name: "Local Eats", count: 21 },
]

type CategoriesWidgetProps = {
  categories?: Category[]
}

export function CategoriesWidget({ categories = defaultCategories }: CategoriesWidgetProps) {
  return (
    <div className="rounded-sm border border-border bg-card p-6">
      <h3 className="text-sm font-bold uppercase tracking-widest text-foreground mb-4">
        Categories
      </h3>
      <div className="flex flex-col gap-0">
        {categories.map((cat, i) => (
          <Link
            key={i}
            href="#"
            className="group flex items-center justify-between py-2.5 border-b border-border last:border-b-0"
          >
            <span className="text-sm text-muted-foreground group-hover:text-accent transition-colors">
              {cat.name}
            </span>
            <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {cat.count}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
