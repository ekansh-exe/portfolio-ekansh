"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { cn } from "@/lib/utils";

import WaveLine from "../ui/WaveLine";
import Button from "@/components/ui/Button";
import { Tooltip } from "../ui/Tooltip-card";

import betrayal from "../../../public/projects/betrayal.png";
import sam from "../../../public/projects/sam.png";
import haritax from "../../../public/projects/haritax.png";
import spotify from "../../../public/projects/spotify.png";
import saferoad from "../../../public/projects/saferoad.png";

const projects = [
  {
    title: "BetrayalNet",
    description:
      "Built a neural framework to detect deception in strategic multi-agent dialogue within Diplomacy using frozen BERT embeddings and psycholinguistic markers.",
    techStack: ["Python", "BERT", "TensorFlow", "NLP"],
    github: "https://github.com/aayush010904/BetrayalNet",
    image: betrayal,
  },
  {
    title: "SAM",
    description:
      "Developed a multimodal retail assistant for Walmart Sparkathon by building custom instruction datasets, designing React UI, and optimizing interaction workflows.",
    techStack: ["React", "Python", "LLMs", "Multimodal AI"],
    github: "https://github.com/codeitnav/Optium",
    image: sam,
  },
  {
    title: "HaritaX",
    description:
      "Designed a hybrid CNN–Transformer ensemble combining VGG16, ResNet50, ViT, and Swin features via a compact MLP classifier achieving 99.76% accuracy.",
    techStack: ["TensorFlow", "CNN", "ViT", "Swin"],
    github: "https://github.com/aayush010904/HaritaX",
    image: haritax,
  },
  {
  title: "SafeRoadAI",
  description:
    "Built a real-time road accident detection and alert system using YOLOv8 and OpenCV for automated incident recognition and notification.",
  techStack: [
    "YOLOv8",
    "OpenCV",
    "Python",
    "Computer Vision"
  ],
  github: "https://github.com/aayush010904/SaferoadAI",
  image: saferoad,
},
  {
    title: "Spotify Hit Predictor",
    description:
      "Implemented a full ML pipeline for predicting song popularity using 40k+ tracks with feature engineering and tuned Random Forest achieving 74.22% accuracy.",
    techStack: ["Python", "Pandas", "Random Forest"],
    github: "https://github.com/ekansh-exe/spotify-hits-predictor",
    image: spotify,
  },
];

const projectTooltips: Record<string, string> = {
  BetrayalNet: "Game theory meets NLP.",
  SAM: "Where my interest in AI and real-world systems came together.",
  HaritaX: "My most research-oriented ML work so far.",
  SafeRoadAI: "Real-time accident detection using computer vision.",
  "Spotify Hit Predictor": "Built this to explore predictive modelling.",
};

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeCard, setActiveCard] = useState(0);

  const content = projects.map((project) => {
    const tooltipText = projectTooltips[project.title];

    const baseDescriptionContent = (
      <div className="flex flex-col gap-4">
        <span className="text-lg text-foreground/90 leading-relaxed">
          {project.description}
        </span>

        <div className="flex flex-wrap gap-2 my-2">
          {project.techStack.map((tech: string, index: number) => (
            <span
              key={index}
              className="
                px-2 py-1 text-xs font-medium rounded-md
                bg-foreground/5
                text-foreground/80
                border border-foreground/10
              "
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mt-2">
          <Button text="GitHub" href={project.github} />
        </div>
      </div>
    );

    const description = tooltipText ? (
      <Tooltip content={tooltipText}>
        <span>{baseDescriptionContent}</span>
      </Tooltip>
    ) : (
      baseDescriptionContent
    );

    return {
      title: project.title,
      description: description,
      content: (
        <div className="relative h-full w-full overflow-hidden rounded-xl">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      ),
    };
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useMotionValueEvent(scrollYProgress, "change", () => {
    const viewportCenter = window.innerHeight / 2;

    let closestIndex = 0;
    let minDistance = Infinity;

    itemRefs.current.forEach((el, index) => {
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const elementCenter = rect.top + rect.height / 2;
      const distance = Math.abs(elementCenter - viewportCenter);

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setActiveCard(closestIndex);
  });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full min-h-screen bg-background text-foreground"
    >
      <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex flex-col min-h-screen pt-24 pb-10">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12 text-center">
          What I&apos;ve been working on.
          <div className="w-3/4 sm:w-[400px] mt-2 mx-auto">
            <WaveLine />
          </div>
        </h2>

        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Left Column */}
            <div className="flex flex-col">
              {content.map((item, index) => {
                const isActive = activeCard === index;

                return (
                  <div
                    key={index}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    className="min-h-[80vh] flex items-center"
                  >
                    <motion.div
                      animate={{
                        opacity: isActive ? 1 : 0.35,
                        filter: isActive ? "blur(0px)" : "blur(4px)",
                      }}
                      transition={{ duration: 0.35 }}
                      className={cn(
                        "max-w-xl transition-colors",
                        isActive
                          ? "text-foreground"
                          : "text-foreground/40"
                      )}
                    >
                      <h3 className="text-3xl font-heading font-semibold mb-6">
                        {item.title}
                      </h3>
                      {item.description}
                    </motion.div>
                  </div>
                );
              })}
            </div>

            {/* Right Column */}
            <div className="hidden lg:block sticky top-0 h-screen">
              <div className="flex items-center justify-center h-full w-full">
                <div className="h-[420px] w-full rounded-xl overflow-hidden border border-foreground/10 shadow-xl bg-background">
                  {content[activeCard]?.content}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;