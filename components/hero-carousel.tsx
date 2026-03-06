"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Calendar, Clock } from "lucide-react"

const heroSlides = [
  {
    image: "/images/sushi-hero.jpg",
    category: "Food",
    title: "Savour the City: Discover London's Best Sushi Spots for Every Taste and Budget",
    date: "Oct 17, 2025",
    readTime: "5 Min Read",
    excerpt:
      "There was a time when sushi in London was a novelty — a culinary curiosity reserved for the adventurous few. Fast-forward to today, and sushi has become a cornerstone of the city's dining scene, found everywhere from Michelin-starred counters to...",
  },
  {
    image: "/images/travel-post.jpg",
    category: "Travel",
    title: "Hidden Coastal Towns You Need to Visit Before Everyone Else Does",
    date: "Sep 28, 2025",
    readTime: "4 Min Read",
    excerpt:
      "Tucked between rugged cliffs and turquoise waters, these unassuming coastal towns offer the kind of charm that mass tourism hasn't yet discovered. From sun-baked harbors to winding cobblestone lanes...",
  },
  {
    image: "/images/culture-post.jpg",
    category: "Culture",
    title: "The World's Most Underrated Art Museums Worth Traveling For",
    date: "Sep 10, 2025",
    readTime: "6 Min Read",
    excerpt:
      "While the Louvre and the Met grab headlines, some of the world's most extraordinary art collections sit quietly in cities most tourists overlook. Here are the hidden gems every art lover should discover...",
  },
]

export function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const slide = heroSlides[current]

  const goNext = () => setCurrent((p) => (p + 1) % heroSlides.length)
  const goPrev = () => setCurrent((p) => (p - 1 + heroSlides.length) % heroSlides.length)

  return (
    <section className="relative mx-auto max-w-[1400px] px-6 pt-6 lg:px-10">
      <div className="relative h-[420px] md:h-[480px] overflow-hidden rounded-lg">
        <Image
          src={slide.image}
          alt={slide.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

        <button
          onClick={goPrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-card/80 text-foreground hover:bg-card transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={goNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-card/80 text-foreground hover:bg-card transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-sm bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground mb-4">
              {slide.category}
            </span>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-white leading-tight font-serif text-balance mb-3">
              {slide.title}
            </h1>
            <div className="flex items-center justify-center gap-4 text-xs text-white/70 mb-3">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {slide.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {slide.readTime}
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed line-clamp-3">
              {slide.excerpt}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
