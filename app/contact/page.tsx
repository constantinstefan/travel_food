import { ContactForm } from "@/components/contact-form"
import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { Mail, MapPin, Phone } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us | Travel and Food",
  description: "Get in touch with the Travel and Food team. We'd love to hear from you.",
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <BlogHeader />

      <main className="flex-1">
        {/* Page header */}
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-[1400px] px-6 py-14 lg:px-10">
            <p className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
              Get in Touch
            </p>
            <h1 className="text-3xl font-bold text-foreground font-serif md:text-4xl text-balance">
              We would love to hear from you
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground leading-relaxed">
              Whether you have a question about our travel guides, want to share a hidden gem,
              or just want to say hello — drop us a message below.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-[1400px] px-6 py-12 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {/* Contact form — takes 2 cols */}
            <div className="lg:col-span-2">
              <div className="rounded-sm border border-border bg-card p-8">
                <h2 className="text-lg font-bold text-foreground font-serif mb-6">
                  Send us a message
                </h2>
                <ContactForm />
              </div>
            </div>

            {/* Sidebar info */}
            <aside className="flex flex-col gap-8">
              {/* Contact info card */}
              <div className="rounded-sm border border-border bg-card p-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-foreground mb-5">
                  Contact Info
                </h3>
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15">
                      <Mail className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">
                        Email
                      </p>
                      <a
                        href="mailto:hello@travelandfood.com"
                        className="text-sm text-foreground hover:text-accent transition-colors"
                      >
                        hello@travelandfood.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15">
                      <Phone className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">
                        Phone
                      </p>
                      <a
                        href="tel:+1234567890"
                        className="text-sm text-foreground hover:text-accent transition-colors"
                      >
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15">
                      <MapPin className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">
                        Location
                      </p>
                      <p className="text-sm text-foreground">
                        London, United Kingdom
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Newsletter mini */}
              <div className="rounded-sm border border-border bg-card p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">
                  Stay Updated
                </p>
                <h3 className="text-lg font-bold text-foreground font-serif mb-3">
                  Subscribe to our newsletter
                </h3>
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                  Get the latest travel tips and food guides delivered straight to your inbox.
                </p>
                <form className="flex flex-col gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-sm border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <button
                    type="submit"
                    className="rounded-sm bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity self-start"
                  >
                    Subscribe
                  </button>
                </form>
              </div>

              {/* Social links */}
              <div className="rounded-sm border border-border bg-card p-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-foreground mb-4">
                  Follow Us
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <a
                    href="#"
                    className="flex flex-col items-center gap-1.5 rounded-sm bg-muted p-3 hover:bg-accent/10 transition-colors"
                    aria-label="Facebook"
                  >
                    <svg className="h-5 w-5 text-foreground" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    <span className="text-[10px] font-medium text-muted-foreground">Facebook</span>
                  </a>
                  <a
                    href="#"
                    className="flex flex-col items-center gap-1.5 rounded-sm bg-muted p-3 hover:bg-accent/10 transition-colors"
                    aria-label="Instagram"
                  >
                    <svg className="h-5 w-5 text-foreground" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                    </svg>
                    <span className="text-[10px] font-medium text-muted-foreground">Instagram</span>
                  </a>
                  <a
                    href="#"
                    className="flex flex-col items-center gap-1.5 rounded-sm bg-muted p-3 hover:bg-accent/10 transition-colors"
                    aria-label="YouTube"
                  >
                    <svg className="h-5 w-5 text-foreground" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    <span className="text-[10px] font-medium text-muted-foreground">YouTube</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <BlogFooter />
    </div>
  )
}
