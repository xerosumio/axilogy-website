import { Mail } from "lucide-react"
import Navbar from "../components/navbar"
import Footer from "../components/footer"
import theme from "../components/site-theme.module.css"

export default function ContactPage() {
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

        <section className={theme.contactContent} aria-label="Contact information">
          <div className={theme.pageWidth}>
            <div id="contact-info" className={[theme.panel, theme.contactPanel, "max-w-xl"].join(" ")}>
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

          </div>
        </section>
      </main>
      <Footer continuousBackground />
    </div>
  )
}
