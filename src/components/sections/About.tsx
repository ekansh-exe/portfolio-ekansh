"use client";

import WaveLine from "../ui/WaveLine";
import Frame from "../ui/Frame";
import { Tooltip } from "../ui/Tooltip-card";
import { useState } from "react";

const About = () => {
  const quotes = [
  "The eyes, chico, they never lie.",
  "Haan ke Haan ?",
  "I'm gonna make him an offer he can't refuse.",
  "Why so serious? Let's put a smile on that face.",
  "Picture Abhi Baaki Hai Mere Dost !"
];

const [quote, setQuote] = useState(quotes[0]);

const changeQuote = () => {
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  setQuote(random);
};
  return (
    <section
      id="about"
      className="w-full min-h-screen bg-background text-foreground overflow-x-hidden"
    >
      <div
        className="
          max-w-7xl mx-auto 
          px-8 sm:px-12 lg:px-20
          flex flex-col justify-center
          min-h-screen
          pt-12
          pb-10
          md:py-0
        "
      >
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 md:mb-12 text-center">
          About Me.
          <div className="w-3/4 sm:w-full max-w-[400px] mt-2 mx-auto">
            <WaveLine />
          </div>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* IMAGE */}
          <div className="flex justify-center order-2 md:order-1 w-full">
            <div className="w-[75%] sm:w-[70%] md:w-full">
              <Frame imageSrc="/hero.png" />
            </div>
          </div>


          {/* TEXT */}
<div className="space-y-6 text-lg md:text-xl font-sans text-foreground/90 leading-relaxed order-1 md:order-2">
  <div>
    I&apos;m a{" "}
    <Tooltip content="Always exploring, always building.">
      <span className="font-semibold text-[#D97A2B]">
        curious developer
      </span>
    </Tooltip>{" "}
    who enjoys learning and implementing new technologies that solve real-world problems. I like turning ideas into reliable digital products from crafting clean interfaces to building backend systems that make things work.
  </div>

  <div>
    My interests lie in machine learning and artificial intelligence along with designing{" "}
    <Tooltip content="Performance-focused backend development with Go and modern tools.">
      <span className="font-semibold text-[#D97A2B]">
        scalable backend systems
      </span>
    </Tooltip>{" "}
    using technologies like Go. I spend most of my time experimenting with modern tech stacks and building data-driven applications.
  </div>

  <div>
    I believe impactful tech is built at the intersection of curiosity, consistency, and{" "}
    <Tooltip content="Learning by building things end-to-end.">
      <span className="font-semibold text-[#D97A2B]">
        thoughtful execution.
      </span>
    </Tooltip>
  </div>

  <div className="text-foreground/80">
  When I&apos;m not working, I&apos;m usually reading or watching{" "}
  <Tooltip content={quote}>
    <span
      onMouseEnter={changeQuote}
      className="font-semibold text-[#D97A2B] cursor-pointer"
    >
      movies
    </span>
  </Tooltip>
</div>
</div>
        </div>
      </div>
    </section>
  );
};

export default About;