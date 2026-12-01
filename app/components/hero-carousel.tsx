"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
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
import { playClickSound } from "./click-sound";
import { flashControl } from "./pilot-feedback";
import opening from "./home-opening.module.css";
import styles from "./pilot-interactions.module.css";

const AutoChangingText = () => {
  const [text, setText] = React.useState("TRADITIONAL");
  const [animationClass, setAnimationClass] = React.useState("");

  React.useEffect(() => {
    const interval = setInterval(() => {
      setAnimationClass("rotate-up-out");
      setTimeout(() => {
        setText((prevText) =>
          prevText === "TRADITIONAL" ? "AI" : "TRADITIONAL"
        );
        setAnimationClass("rotate-up-in");
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleAnimationEnd = () => {
    setAnimationClass(""); // 重置 animationClass 状态
  };

  return (
    <span className={`inline-block w-[300px] ${opening.changingWord}`}>
      <span
        className={`inline-block ${animationClass}`}
        onAnimationEnd={handleAnimationEnd}
      >
        {text}
      </span>
    </span>
  );
};

const slides = [
  {
    title: "GENERATOR",
    description: "The future of business is AI. Are you ready?",
    buttons: ["Contact us today", "Learn more"],
  },
  {
    title: "SOFTWARE DEVELOPMENT",
    description:
      "Comprehensive solutions tailored to your unique business requirements",
    buttons: ["Call us today", "Explore services", "View case studies"],
  },
  {
    title: "IT & BIZ ADVISORY",
    description:
      "Expert guidance to optimize your technology infrastructure and strategy",
    buttons: ["Schedule a consultation", "Our approach"],
  },
];

export default function HeroCarousel() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (!carouselApi) return;
    const sync = () => setActiveIndex(carouselApi.selectedScrollSnap());
    sync();
    carouselApi.on("select", sync).on("reInit", sync);
    return () => {
      carouselApi.off("select", sync).off("reInit", sync);
    };
  }, [carouselApi]);

  const handleLearnMore = () => {
    const aiServicesSection = document.getElementById("ai-services");
    if (aiServicesSection) {
      aiServicesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleExploreServices = () => {
    const softwareServicesSection = document.getElementById(
      "software-development-services"
    );
    if (softwareServicesSection) {
      softwareServicesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleButtonClick = (buttonText: string) => {
    if (buttonText === "Learn more") {
      handleLearnMore();
    } else if (buttonText === "Explore services") {
      handleExploreServices();
    } else if (buttonText === "View case studies") {
      const caseStudiesSection = document.getElementById("case-studies");
      if (caseStudiesSection) {
        caseStudiesSection.scrollIntoView({ behavior: "smooth" });
      }
    } else if (buttonText === "Our approach") {
      const itConsultingSection = document.getElementById("it-consulting");
      if (itConsultingSection) {
        itConsultingSection.scrollIntoView({ behavior: "smooth" });
      }
    } else if (
      buttonText === "Contact us today" ||
      buttonText === "Call us today" ||
      buttonText === "Schedule a consultation"
    ) {
      router.push("/contact");
    }
  };

  return (
    <section className="relative min-h-screen flex items-center">
      <style jsx>{`
        ${rotateUpKeyframes}
        ${rotateUpStyles}
        ${slideInKeyframes}
      `}</style>

      <div className="relative z-20 container mx-auto px-4 pt-32">
        <Carousel
          className="w-full max-w-6xl mx-auto px-4 md:px-20"
          setApi={setCarouselApi}
          aria-label="Axilogy services"
        >
          <CarouselContent>
            {slides.map((slide, index) => (
              <CarouselItem key={slide.title} aria-hidden={index !== activeIndex}>
                <div className="max-w-3xl">
                  <h2 className="text-white/75 text-xl mb-4 tracking-wider">
                    THE FUTURE OF TECHNOLOGY IS HERE WITH AXILOGY'S
                  </h2>
                  <h1 className="mf text-6xl md:text-8xl font-bold text-white mb-8 leading-tight tracking-wider">
                    {index === 0 ? <AutoChangingText /> : null} {slide.title}
                  </h1>
                  <p className="text-xl text-white/90 mb-8 max-w-2xl mp">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap gap-4 mb-8 btn-text">
                    {slide.buttons.map((buttonText, buttonIndex) => {
                      const primary = buttonIndex === 0;
                      const appearance = primary
                        ? opening.mainAction
                        : buttonIndex === 1
                          ? opening.secondaryAction
                          : opening.textAction;

                      return (
                        <Button
                          key={buttonText}
                          type="button"
                          size="lg"
                          tabIndex={index === activeIndex ? undefined : -1}
                          className={`${styles.control} ${styles.heroButton} ${opening.action} ${appearance} text-lg ${index === activeIndex ? "slide-in" : ""}`}
                          style={{ animationDelay: buttonIndex * 100 + "ms" }}
                          onClick={(event) => {
                            if (primary) playClickSound();
                            else flashControl(event);
                            handleButtonClick(buttonText);
                          }}
                        >
                          {buttonText}
                          {primary && <span className={opening.buttonLight} aria-hidden="true" />}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className={styles.heroArrows} role="group" aria-label="Slide controls">
            <CarouselPrevious
              className={`left-0 ${styles.control} ${styles.secondary} ${styles.heroArrow}`}
              onClickCapture={flashControl}
            />
            <CarouselNext
              className={`right-0 ${styles.control} ${styles.secondary} ${styles.heroArrow}`}
              onClickCapture={flashControl}
            />
          </div>
        </Carousel>
      </div>
    </section>
  );
}

const rotateUpKeyframes = `
  @keyframes rotateUp {
    0% { transform: rotateX(0); opacity: 1; }
    50% { transform: rotateX(-90deg); opacity: 0; }
    100% { transform: rotateX(0); opacity: 1; }
  }
`;

const rotateUpStyles = `
  .rotate-up-out {
    animation: rotateUp 1s ease-in-out forwards;
    display: inline-block;
  }
  .rotate-up-in {
    animation: rotateUp 1s ease-in-out reverse forwards;
    display: inline-block;
  }
`;

const slideInKeyframes = `
  @keyframes slideIn {
    0% { transform: translateY(100%); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
  }
  .slide-in {
    animation: slideIn 0.5s ease-out forwards;
  }
`;
