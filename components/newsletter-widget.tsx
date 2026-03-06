"use client"

import { useState } from "react"

export function NewsletterWidget() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <div className="rounded-sm border border-border bg-card p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">
        Get in Touch
      </p>
      <h3 className="text-xl font-bold text-foreground font-serif mb-6">
        Subscribe to our newsletter
      </h3>

      {submitted ? (
        <p className="text-sm text-muted-foreground">
          Thanks for subscribing! Check your inbox soon.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-sm border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            className="rounded-sm bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity self-start"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  )
}
