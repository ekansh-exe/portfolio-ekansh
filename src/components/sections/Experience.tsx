"use client";

import Image from "next/image";
import { Timeline } from "@/components/ui/Timeline";
import WaveLine from "../ui/WaveLine";

import apka from "../../../public/experience/apka.png";
import ps from "../../../public/experience/ps.svg";
import sd from "../../../public/experience/sd.png";

const Experience = () => {
  const data = [
    {
      title: "2025",
      content: (
        <div className="flex flex-wrap gap-4">
          <Image
            src={apka}
            alt="ApkaInterior"
            width={80}
            height={80}
            className="rounded-lg object-cover shadow-md w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
          />
          <div className="flex-1">
            <h2 className="text-foreground text-sm sm:text-base md:text-lg font-bold">
              ApkaInterior.com <br /> Data Analyst Intern
            </h2>
            <h3 className="text-foreground/70 text-xs sm:text-sm md:text-base">
              Duration: January 2025 - March 2025
            </h3>
            <p className="text-foreground/80 text-xs sm:text-sm md:text-base mt-2 leading-relaxed">
              Redesigned internal web-data extraction workflows reducing processing time by 10%. Built an interactive Power BI dashboard for faster business decisions and improved ETL pipeline consistency.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "2024",
      content: (
        <div className="flex flex-wrap gap-4">
          <Image
            src={ps}
            alt="PS Construction"
            width={80}
            height={80}
            className="rounded-lg object-cover shadow-md w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
          />
          <div className="flex-1">
            <h2 className="text-foreground text-sm sm:text-base md:text-lg font-bold">
              PS Construction (with Jio Telecom) <br /> Project Intern
            </h2>
            <h3 className="text-foreground/70 text-xs sm:text-sm md:text-base">
              Duration: June 2024 - July 2024
            </h3>
            <p className="text-foreground/80 text-xs sm:text-sm md:text-base mt-2 leading-relaxed">
              Coordinated with 10+ vendors to ensure uninterrupted telecom infrastructure supply. Implemented safety standards across 5 construction sites and resolved logistics bottlenecks.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "2023",
      content: (
        <div className="flex flex-wrap gap-4">
          <Image
            src={sd}
            alt="SD Construction"
            width={80}
            height={80}
            className="rounded-lg object-cover shadow-md w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
          />
          <div className="flex-1">
            <h2 className="text-foreground text-sm sm:text-base md:text-lg font-bold">
              SD Construction <br /> Project Data Coordinator
            </h2>
            <h3 className="text-foreground/70 text-xs sm:text-sm md:text-base">
              Duration: November 2022 - April 2024
            </h3>
            <p className="text-foreground/80 text-xs sm:text-sm md:text-base mt-2 leading-relaxed">
              Built a data-driven tracking system for labour, materials, and expenses for a ₹30L+ civil project and supported BSNL’s 50+ km optical fiber rollout.
            </p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="experience"
      className="w-full min-h-screen bg-background text-foreground overflow-x-hidden"
    >
      <div
        className="
          max-w-7xl mx-auto
          px-8 sm:px-12 lg:px-20
          flex flex-col justify-center
          min-h-screen
          pt-12
          pb-16
        "
      >
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 md:mb-12 text-center text-foreground">
          My journey so far.
          <div className="w-3/4 sm:w-full max-w-[400px] mt-2 mx-auto">
            <WaveLine />
          </div>
        </h2>

        <Timeline data={data} />
      </div>
    </section>
  );
};

export default Experience;