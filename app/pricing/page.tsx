"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CheckCircle2,
  XCircle,
  CreditCard,
  InfinityIcon,
  Box,
  Server,
  Globe,
  Shield,
  Cpu,
  MemoryStickIcon as Memory,
  HardDrive,
  Monitor,
} from "lucide-react";
import SiteButton from "../components/site-button";
import theme from "../components/site-theme.module.css";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { flashControl } from "../components/pilot-feedback";
import styles from "../components/pilot-interactions.module.css";
import PricingPhoto from "./pricing-photo";

export default function PricingPage() {
  const router = useRouter();
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [activePanel, setActivePanel] = useState(0);

  useEffect(() => {
    if (!carouselApi) return;
    const update = () => setActivePanel(carouselApi.selectedScrollSnap());
    update();
    carouselApi.on("select", update).on("reInit", update);
    return () => {
      carouselApi.off("select", update).off("reInit", update);
    };
  }, [carouselApi]);

  const handleCallUsNowClick = () => {
    router.push("/contact");
    // Add a small delay to ensure the page transition is complete
    setTimeout(() => {
      const firstSlide = document.querySelector("section");
      if (firstSlide) {
        firstSlide.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const specs = [
    {
      category: "Processor",
      icon: Cpu,
      items: [
        { label: "Brand", value: "IBM" },
        { label: "Type", value: "Celeron D" },
        { label: "Speed", value: "3.4 GHz" },
        { label: "Cores", value: "4" },
        { label: "Socket", value: "BGA 413" },
      ],
    },
    {
      category: "Memory",
      icon: Memory,
      items: [
        { label: "RAM Size", value: "8 GB" },
        { label: "Technology", value: "DDR4" },
        { label: "Type", value: "SODIMM" },
        { label: "Max Supported", value: "8 GB" },
      ],
    },
    {
      category: "Storage",
      icon: HardDrive,
      items: [
        { label: "Capacity", value: "256 GB" },
        { label: "Type", value: "SSD" },
        { label: "Interface", value: "Solid State" },
      ],
    },
    {
      category: "Display & Graphics",
      icon: Monitor,
      items: [
        { label: "Graphics", value: "Intel Integrated" },
        { label: "Resolution", value: "1920 x 1080" },
        { label: "HDMI Ports", value: "1" },
      ],
    },
  ];

  const features = [
    {
      name: "On-premises deployment",
      cuby: true,
      chatgpt: false,
      gemini: false,
    },
    { name: "Offline capability", cuby: true, chatgpt: false, gemini: false },
    { name: "Data privacy", cuby: true, chatgpt: false, gemini: false },
    { name: "Customizable model", cuby: true, chatgpt: false, gemini: false },
    { name: "No internet required", cuby: true, chatgpt: false, gemini: false },
    { name: "Text generation", cuby: true, chatgpt: true, gemini: true },
    { name: "Image generation", cuby: true, chatgpt: true, gemini: true },
    { name: "Code generation", cuby: true, chatgpt: true, gemini: true },
    { name: "Data analysis", cuby: true, chatgpt: true, gemini: true },
    { name: "API access", cuby: true, chatgpt: true, gemini: true },
    { name: "Web search integration", cuby: true, chatgpt: true, gemini: true },
    { name: "Regular updates", cuby: true, chatgpt: true, gemini: true },
  ];

  return (
    <main>
      <section id="pricing-options" className={theme.pricingIntro}>
        <div className={theme.pageWidth}>
          <h1 className={`${theme.pageHeading} mb-10 text-center`}>
            CUBY<span className={theme.accent}>AI</span> Pricing
          </h1>

          <Carousel
            className="w-full"
            aria-label="CUBYAI package and technical specifications"
            opts={{ breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } } }}
            setApi={setCarouselApi}
          >
            <CarouselContent>
              {/* Pricing Slide */}
              <CarouselItem aria-hidden={activePanel !== 0}>
                <div className="flex justify-center">
                  <div data-price-panel="package" data-active={activePanel === 0} className={`${theme.panel} ${theme.pricingCard} max-w-4xl w-full`}>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-4">
                          CUBYAI Enterprise Package
                        </h2>
                        <div className="flex flex-wrap items-baseline gap-x-2 mb-6">
                          <span className={`text-[clamp(2rem,5vw,3.5rem)] tracking-tight font-bold ${theme.accent}`}>
                            20,000 HKD
                          </span>
                          <span className="text-lg text-white/70">
                            one-time
                          </span>
                        </div>
                        <ul className="text-white/80 text-base mb-6 space-y-2">
                          <li className="flex items-center">
                            <CreditCard className={`h-5 w-5 mr-2 flex-shrink-0 ${theme.icon}`} />
                            <span>One-time payment</span>
                          </li>
                          <li className="flex items-center">
                            <Server className={`h-5 w-5 mr-2 flex-shrink-0 ${theme.icon}`} />
                            <span>On-premises deployment</span>
                          </li>
                          <li className="flex items-center">
                            <Shield className={`h-5 w-5 mr-2 flex-shrink-0 ${theme.icon}`} />
                            <span>Data privacy & control</span>
                          </li>
                          <li className="flex items-center">
                            <Box className={`h-5 w-5 mr-2 flex-shrink-0 ${theme.icon}`} />
                            <span>All CUBYAI features</span>
                          </li>
                          <li className="flex items-center">
                            <InfinityIcon className={`h-5 w-5 mr-2 flex-shrink-0 ${theme.icon}`} />
                            <span>Unlimited usage</span>
                          </li>
                          <li className="flex items-center">
                            <Globe className={`h-5 w-5 mr-2 flex-shrink-0 ${theme.icon}`} />
                            <span>Web search integration</span>
                          </li>
                        </ul>
                        <div className="text-center md:text-left">
                          <SiteButton
                            onClick={handleCallUsNowClick}
                            tabIndex={activePanel === 0 ? undefined : -1}
                            size="lg"
                            className="w-full md:w-auto min-h-11 h-auto px-6 py-3 text-base"
                          >
                            Get Started with CUBYAI
                          </SiteButton>
                        </div>
                      </div>
                      <div className="flex items-center justify-center">
                        <PricingPhoto active={activePanel === 0} />
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>

              {/* Technical Specifications Slide */}
              <CarouselItem aria-hidden={activePanel !== 1}>
                <div className="flex justify-center">
                  <div data-price-panel="specifications" data-active={activePanel === 1} className={`${theme.panel} ${theme.pricingCard} max-w-4xl w-full`}>
                    <h2 className="text-2xl font-bold text-white mb-6">
                      Technical Specifications
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                      {specs.map((section, index) => (
                        <div key={index} className="space-y-4">
                          <div className="flex items-center gap-2 mb-4">
                            <section.icon className={`h-6 w-6 ${theme.icon}`} />
                            <h3 className="text-lg font-semibold text-white">
                              {section.category}
                            </h3>
                          </div>
                          <div className="space-y-2">
                            {section.items.map((item, itemIndex) => (
                              <div
                                key={itemIndex}
                                className="flex justify-between text-sm"
                              >
                                <span className="text-gray-400">
                                  {item.label}
                                </span>
                                <span className="text-white font-medium">
                                  {item.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 text-sm text-gray-400">
                      <p>Package Dimensions: 16 x 16 x 10.5 cm</p>
                      <p>Weight: 1.1 kg</p>
                      <p>Operating System: Windows</p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            </CarouselContent>

            <div className="flex justify-center mt-4 space-x-4" role="group" aria-label="Pricing panels">
              <CarouselPrevious
                className={`relative inset-0 translate-y-0 size-11 ${styles.control} ${styles.secondary}`}
                onClickCapture={flashControl}
              />
              <CarouselNext
                className={`relative inset-0 translate-y-0 size-11 ${styles.control} ${styles.secondary}`}
                onClickCapture={flashControl}
              />
            </div>
          </Carousel>
        </div>
      </section>

      <section
        className={theme.pricingNext}
      >
        <div className={theme.pageWidth}>
          <h2 id="feature-comparison" className="text-3xl font-bold text-white mb-8 text-center">
            Feature Comparison
          </h2>

          <div className={theme.tableViewport} tabIndex={0} role="region" aria-labelledby="feature-comparison">
            <div className="inline-block min-w-full align-middle">
              <div className="overflow-hidden border-b border-gray-700">
                <Table className={theme.pricingTable}>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="py-2 px-4 text-left text-[10px] font-medium text-white uppercase tracking-wider">
                        Feature
                      </TableHead>
                      <TableHead className="py-2 px-4 text-center text-[10px] font-medium text-white uppercase tracking-wider">
                        CUBYAI (OLAMA)
                      </TableHead>
                      <TableHead className="py-2 px-4 text-center text-[10px] font-medium text-white uppercase tracking-wider">
                        ChatGPT (Paid)
                      </TableHead>
                      <TableHead className="py-2 px-4 text-center text-[10px] font-medium text-white uppercase tracking-wider">
                        Google Gemini (Paid)
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {features.map((feature, index) => (
                      <TableRow key={index}>
                        <TableCell className="py-3 px-4 text-sm font-medium text-white">
                          {feature.name}
                        </TableCell>
                        <TableCell className="py-2 px-4 text-center">
                          {feature.cuby ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500 mx-auto" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500 mx-auto" />
                          )}
                        </TableCell>
                        <TableCell className="py-2 px-4 text-center">
                          {feature.chatgpt ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500 mx-auto" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500 mx-auto" />
                          )}
                        </TableCell>
                        <TableCell className="py-2 px-4 text-center">
                          {feature.gemini ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500 mx-auto" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500 mx-auto" />
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={theme.pricingNext}
      >
        <div className={`${theme.pageWidth} text-center`}>
          <div className={`${theme.panel} ${theme.pricingCard} max-w-3xl mx-auto`}>
            <h2 className="text-3xl font-bold text-white mb-6">
              Why Choose CUBYAI?
            </h2>
            <p className="text-white/80 text-lg mb-6">
              CUBYAI offers unparalleled privacy and control with its
              on-premises deployment, making it the ideal choice for businesses
              that prioritize data security and customization.
            </p>
            <p className="text-white/80 text-lg mb-6">
              With our one-time pricing model, you get full access to all
              features without any recurring costs, allowing you to leverage AI
              technology without straining your budget.
            </p>
            <p className="text-white/80 text-lg mb-8 font-semibold">
              Powered by NATON LAB, CUBYAI brings you state-of-the-art AI
              capabilities tailored for enterprise needs.
            </p>
            <SiteButton
              size="lg"
              className="min-h-11 h-auto px-6 py-3 text-base"
              onClick={handleCallUsNowClick}
            >
              Contact Us for More Information
            </SiteButton>
          </div>
        </div>
      </section>
    </main>
  );
}
