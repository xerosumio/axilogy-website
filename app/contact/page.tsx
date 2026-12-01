"use client"

import { useEffect, useState, type FormEvent } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail } from "lucide-react"
import Navbar from "../components/navbar"
import Footer from "../components/footer"
import SiteButton from "../components/site-button"
import theme from "../components/site-theme.module.css"

export default function ContactPage() {
  const [ready, setReady] = useState(false)
  const [status, setStatus] = useState<"idle" | "sending" | "complete">("idle")

  useEffect(() => setReady(true), [])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!ready || status === "sending") return
    const form = event.currentTarget
    setStatus("sending")
    await new Promise((resolve) => window.setTimeout(resolve, 550))
    form.reset()
    setStatus("complete")
  }

  return (
    <div className={`${theme.surface} ${theme.contactSurface}`}>
      <Navbar />
      <main>
        <section className={theme.contactHero} aria-labelledby="contact-heading">
          <div className={theme.pageWidth}>
            <h1 id="contact-heading" className={theme.pageHeading}>
              Get in Touch with <span className={theme.accent}>Axilogy</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80">
              We're here to answer your questions and discuss how we can help transform your business with
              cutting-edge AI and IT solutions.
            </p>
          </div>
        </section>

        <section className={theme.contactContent} aria-label="Contact information and message form">
          <div className={[theme.pageWidth, "grid items-start gap-6 md:grid-cols-[.8fr_1.2fr] md:gap-10"].join(" ")}>
            <div id="contact-info" className={[theme.panel, theme.contactPanel].join(" ")}>
              <h2 className="text-2xl font-semibold mb-5">Contact Information</h2>
              <div className="flex items-center gap-3">
                <Mail className={theme.icon} size={20} aria-hidden="true" />
                <a className={theme.contactEmail} href="mailto:info@axilogy.io">info@axilogy.io</a>
              </div>

              <h2 className="text-2xl font-semibold mt-9 mb-4">Office Hours</h2>
              <p className="text-white/80 leading-relaxed">
                Monday - Friday: 9:00 AM - 6:00 PM
                <br />
                Saturday: 10:00 AM - 2:00 PM
                <br />
                Sunday: Closed
              </p>
            </div>

            <div id="message-form" className={[theme.panel, theme.contactPanel, theme.contactForm].join(" ")}>
              <h2 className="text-2xl font-semibold mb-5">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5" aria-busy={status === "sending"}>
                <div className={theme.contactField}>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required autoComplete="name" className={["mt-2", theme.field].join(" ")} />
                </div>
                <div className={theme.contactField}>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" required autoComplete="email" className={["mt-2", theme.field].join(" ")} />
                </div>
                <div className={theme.contactField}>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" required rows={5} className={["mt-2", theme.field].join(" ")} />
                </div>
                <SiteButton type="submit" disabled={!ready || status === "sending"} className="w-full min-h-11">
                  {status === "sending" ? "Sending..." : "Send Message"}
                </SiteButton>
                {status === "complete" && (
                  <p role="status" className="text-sm text-sky-200">
                    Preview submission complete. To reach Axilogy, email info@axilogy.io.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer continuousBackground />
    </div>
  )
}
