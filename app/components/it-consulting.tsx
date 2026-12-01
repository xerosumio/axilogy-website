"use client"

import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel"
import { useEffect, useState } from "react"
import PhotoZoom from "./photo-zoom"
import { ServiceCard } from "./service-card"
import { flashControl } from "./pilot-feedback"
import styles from "./pilot-interactions.module.css"

const consultingServices = [
  {
    title: "Business Strategy Development",
    description:
      "Unlocking Your Business Potential: We work with you to align your IT strategy with your overall business goals. We help you identify key performance indicators (KPIs), assess your current IT capabilities, and develop a roadmap for achieving your desired business outcomes.",
    strengths: [
      {
        title: "Strategic Alignment",
        description: "Ensure IT initiatives support overall business objectives",
      },
      {
        title: "KPI Identification",
        description: "Define measurable indicators of success",
      },
      {
        title: "Capability Assessment",
        description: "Evaluate current IT infrastructure and skills",
      },
    ],
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-eB4OlQbkVM1UxiLXC2VA1xRgeAvoPU.png",
  },
  {
    title: "Technology Roadmap Planning & Execution",
    description:
      "Future-Proofing Your Business: We create a customized technology roadmap that guides your company's digital transformation. We evaluate emerging technologies, identify potential risks and challenges, and develop a phased implementation plan to ensure your business thrives in the future.",
    strengths: [
      {
        title: "Digital Transformation",
        description: "Guide your business through technological evolution",
      },
      {
        title: "Risk Assessment",
        description: "Identify and mitigate potential challenges",
      },
      {
        title: "Phased Implementation",
        description: "Develop a structured plan for technology adoption",
      },
    ],
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hWWx7MfK5jg2nYo7h5XGmU70GTgUvA.png",
  },
  {
    title: "Data Analysis and Decision-Making Support",
    description:
      "Data-Driven Decisions for Success: We help you unlock the power of your data. Our team leverages advanced analytics to uncover valuable insights, optimize your business processes, and identify new opportunities for growth. We empower you to make informed decisions based on data-driven evidence.",
    strengths: [
      {
        title: "Advanced Analytics",
        description: "Utilize cutting-edge tools to extract insights",
      },
      {
        title: "Process Optimization",
        description: "Streamline operations based on data analysis",
      },
      {
        title: "Growth Opportunity Identification",
        description: "Discover new avenues for business expansion",
      },
    ],
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-NCLpi84GYWhdUGWtms2eoaatZOTCGV.png",
  },
]

export default function ITConsulting() {
  const [api, setApi] = useState<CarouselApi>()
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!api) return
    const select = () => setActiveIndex(api.selectedScrollSnap())
    select()
    api.on("select", select).on("reInit", select)
    return () => {
      api.off("select", select).off("reInit", select)
    }
  }, [api])

  return (
    <section id="it-consulting" className="py-24 relative min-h-screen flex items-center">
      <div className="container mx-auto px-4 relative z-20">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">IT Consulting and Strategy</h2>
        <Carousel className="w-full max-w-6xl mx-auto" aria-label="IT consulting services" setApi={setApi}>
          <CarouselContent>
            {consultingServices.map((service, index) => (
              <CarouselItem key={index} aria-hidden={activeIndex !== index}>
                <ServiceCard className="bg-gray-800/90 border-gray-700 overflow-hidden h-[70vh] flex flex-col">
                  <div className="p-8 flex-grow overflow-auto">
                    <div className="flex flex-col lg:flex-row gap-8 h-full">
                      <div className="flex-1">
                        <CardHeader className="p-0 mb-6">
                          <CardTitle className="text-2xl font-bold text-white mb-4">{service.title}</CardTitle>
                          <CardDescription className="text-gray-400 text-lg">{service.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                          <h3 className="text-xl font-semibold text-white mb-4 uppercase tracking-wide">
                            Our Approach
                          </h3>
                          <div className="space-y-4">
                            {service.strengths.map((strength, idx) => (
                              <div key={idx}>
                                <h4 className="text-sky-200 text-lg font-semibold mb-2">
                                  {strength.title}
                                </h4>
                                <p className="text-gray-400">{strength.description}</p>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </div>
                      {service.image && (
                        <div className="lg:w-[45%] flex-shrink-0">
                          <div className="sticky top-8">
                            <PhotoZoom
                              src={service.image}
                              alt={`${service.title} visualization`}
                              width={800}
                              height={600}
                              className="object-contain w-full h-auto"
                              triggerClassName="w-full"
                              triggerTabIndex={activeIndex === index ? undefined : -1}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </ServiceCard>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-8 space-x-4">
            <CarouselPrevious
              className={`relative inset-0 size-11 translate-y-0 ${styles.control} ${styles.secondary}`}
              onClickCapture={flashControl}
            />
            <CarouselNext
              className={`relative inset-0 size-11 translate-y-0 ${styles.control} ${styles.secondary}`}
              onClickCapture={flashControl}
            />
          </div>
        </Carousel>
      </div>
    </section>
  )
}

