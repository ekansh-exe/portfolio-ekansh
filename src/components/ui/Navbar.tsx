"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import Hamburger from "./Hamburger";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  // Wait for client mount (fixes Next.js hydration issue)
  useEffect(() => {
    setMounted(true);

    const current = document.documentElement.getAttribute("data-theme") as
      | "light"
      | "dark"
      | null;

    if (current) setTheme(current);

    const observer = new MutationObserver(() => {
      const t = document.documentElement.getAttribute("data-theme") as
        | "light"
        | "dark";
      if (t) setTheme(t);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Logo selection AFTER mount
  const logoSrc =
    mounted && theme === "dark"
      ? "/logo_light.png"
      : "/logo_dark.png";

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300
        ${
          scrolled
            ? "h-14 md:h-16 bg-background/90 backdrop-blur-xl"
            : "h-20 md:h-24 bg-background md:bg-transparent"
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-full">

        {/* Logo */}
        <Link href="#hero" className="flex items-center">
          {mounted && (
            <Image
              key={logoSrc}
              src={logoSrc}
              alt="Logo"
              width={50}
              height={50}
              priority
              className="md:w-[40px] md:h-[40px] w-[30px] h-[30px] object-contain py-2 cursor-pointer"
            />
          )}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10 text-foreground font-semibold">
          <Link href="#about" className="hover:opacity-70 transition">About</Link>
          <Link href="#skills" className="hover:opacity-70 transition">Skills</Link>
          <Link href="#projects" className="hover:opacity-70 transition">Projects</Link>
          <Link href="#experience" className="hover:opacity-70 transition">Experience</Link>
          <Link href="#contact" className="hover:opacity-70 transition">Contact</Link>

          <ThemeToggle />
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-3 text-foreground">
          <ThemeToggle />
          <Hamburger />
        </div>
      </div>
    </nav>
  );
}