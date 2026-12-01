"use client"
import theme from "../components/site-theme.module.css"

export default function AboutPage() {
  return (
    <main className="relative z-10">
      {/* Vision Section */}
      <section className={theme.aboutHero}>
        <div className={theme.pageWidth}>
          <div
            className="max-w-4xl"
          >
            <div className="space-y-6">
              <h1 className={theme.pageHeading}>
                <span className="text-white">OUR </span>
                <span className={theme.accent}>VISION</span>
              </h1>
              <p className="text-xl text-white/80 leading-relaxed">
                We envision a future where technology seamlessly integrates with human life, driving innovation and
                empowering individuals and businesses. We strive to be at the forefront of technological advancement,
                delivering cutting-edge solutions that address real-world challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section id="our-values" className={theme.pageWidth}>
        <div>
          <div
            className={theme.values}
          >
            <h2 className={`${theme.pageHeading} text-4xl`}>Our Values</h2>
            <div className={theme.valuesGrid}>
              {[
                {
                  title: "Innovation",
                  description:
                    "We embrace innovation and seek out new opportunities to push the boundaries of technology.",
                },
                {
                  title: "Excellence",
                  description:
                    "We strive for excellence in everything we do, from project execution to client service.",
                },
                {
                  title: "Integrity",
                  description: "We conduct business with honesty, transparency, and ethical principles.",
                },
                {
                  title: "Collaboration",
                  description: "We foster strong partnerships with our clients and team members.",
                },
                {
                  title: "Customer Focus",
                  description: "We prioritize our clients' needs and strive to deliver exceptional value.",
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className={theme.panel}
                >
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-white/80">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Experience Section */}
      <section className={`${theme.pageWidth} ${theme.aboutClosing}`}>
        <div>
          <div
            className="max-w-6xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-6xl tracking-tight font-bold mb-8 leading-tight">
              <span className="text-white">Shape the way we work with our </span>
              <span className={theme.accent}>clients</span>
              <span className="text-white"> and delivering an outstanding user </span>
              <span className={theme.accent}>experience</span>
            </h2>
            <div className="max-w-3xl mx-auto space-y-4">
              <p className="text-2xl text-white/80">
                We've helped clients modernize their operations and boost productivity.
              </p>
              <p className="text-xl text-white/60">Empowering businesses with innovative technology solutions.</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

