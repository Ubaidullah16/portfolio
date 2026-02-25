"use client";

import { Separator } from "@/components/ui/separator";
import { Heart, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-10 px-6 relative">
      <Separator className="mb-10 opacity-30" />
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
        <p className="font-mono text-xs">
          &copy; {new Date().getFullYear()}{" "}
          <span className="gradient-text font-semibold">Ubaidullah Amir</span>.
          All rights reserved.
        </p>
        <p className="flex items-center gap-1.5 text-xs">
          Built with{" "}
          <Heart className="h-3 w-3 text-red-500 fill-red-500 animate-pulse" />{" "}
          using <span className="text-primary font-medium">Next.js</span>,{" "}
          <span className="text-primary font-medium">Tailwind</span> &{" "}
          <span className="text-primary font-medium">GSAP</span>
        </p>
        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-full border border-border/50 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
