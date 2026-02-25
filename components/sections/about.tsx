"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Separator } from "@/components/ui/separator";
import {
  Code2,
  Cloud,
  Layers,
  Zap,
  Coffee,
  Terminal,
  Rocket,
  Heart,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 2, suffix: "+", label: "Years Experience", icon: Zap },
  { value: 4, suffix: "+", label: "Roles Held", icon: Layers },
  { value: 10, suffix: "+", label: "Networks Deployed", icon: Code2 },
  { value: 99, suffix: "%", label: "Uptime Maintained", icon: Cloud },
];

const highlights = [
  { text: "Cisco / Huawei", icon: Terminal },
  { text: "Data Centers", icon: Cloud },
  { text: "Ubiquiti UniFi", icon: Rocket },
  { text: "Network Security", icon: Code2 },
  { text: "CCTV & NVR", icon: Heart },
  { text: "Troubleshooting", icon: Coffee },
];

function AnimatedCounter({
  target,
  suffix,
  triggered,
}: {
  target: number;
  suffix: string;
  triggered: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    let start = 0;
    const duration = 2000;
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.floor(eased * target);
      setCount(start);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, triggered]);

  return (
    <span className="counter-value">
      {count}
      {suffix}
    </span>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const [countersTriggered, setCountersTriggered] = useState(false);

  const triggerCounters = useCallback(() => setCountersTriggered(true), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading chars fly in
      if (headingRef.current) {
        const text = headingRef.current.textContent || "";
        headingRef.current.innerHTML = text
          .split("")
          .map((char) =>
            char === " "
              ? " "
              : `<span class="split-char" style="opacity:0; transform:translateY(50px) rotateX(-90deg)">${char}</span>`,
          )
          .join("");

        gsap.to(headingRef.current.querySelectorAll(".split-char"), {
          opacity: 1,
          y: 0,
          rotateX: 0,
          stagger: 0.04,
          duration: 0.8,
          ease: "back.out(2)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        });
      }

      // Separator grow
      gsap.fromTo(
        ".about-separator",
        { width: 0 },
        {
          width: "4rem",
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        },
      );

      // Avatar ring spin + scale in
      gsap.fromTo(
        avatarRef.current,
        { scale: 0, rotation: -180, opacity: 0 },
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 1.2,
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: { trigger: ".about-main", start: "top 75%" },
        },
      );

      // Bio text slides
      gsap.fromTo(
        ".about-bio",
        { opacity: 0, y: 30, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-main", start: "top 70%" },
        },
      );

      // Highlight tags pop in
      gsap.fromTo(
        ".about-tag",
        { opacity: 0, scale: 0, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.5,
          ease: "back.out(3)",
          scrollTrigger: { trigger: ".about-tags", start: "top 80%" },
        },
      );

      // Quote line
      gsap.fromTo(
        ".about-quote",
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-quote", start: "top 85%" },
        },
      );

      // Stats cards with 3D flip
      gsap.fromTo(
        ".about-stat",
        { opacity: 0, rotateY: -90, transformPerspective: 600 },
        {
          opacity: 1,
          rotateY: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: ".about-stats",
            start: "top 85%",
            onEnter: triggerCounters,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [triggerCounters]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-36 px-6 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="mx-auto max-w-5xl space-y-20 relative z-10">
        {/* Header */}
        <div className="space-y-4">
          <p className="text-primary font-mono text-sm tracking-wider uppercase">
            // who i am
          </p>
          <h2
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight"
            style={{ perspective: "800px" }}
          >
            About Me
          </h2>
          <Separator
            className="about-separator bg-primary h-1 rounded-full"
            style={{ width: 0 }}
          />
        </div>

        {/* Main content: avatar + bio */}
        <div className="about-main grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 items-start">
          {/* Avatar / visual element */}
          <div className="flex justify-center md:justify-start">
            <div
              ref={avatarRef}
              className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full opacity-0"
            >
              {/* Spinning gradient ring */}
              <div className="absolute inset-0 rounded-full p-[3px] bg-gradient-to-tr from-primary via-accent to-primary animate-spin-slow">
                <div className="w-full h-full rounded-full bg-background" />
              </div>
              {/* Inner content */}
              <div className="absolute inset-[6px] rounded-full bg-card/80 backdrop-blur-sm border border-border/30 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl sm:text-5xl font-bold gradient-text">
                    UA
                  </p>
                  <p className="text-[10px] font-mono text-muted-foreground mt-1 tracking-wider">
                    net.admin()
                  </p>
                </div>
              </div>
              {/* Orbiting dot */}
              <div className="absolute inset-0 animate-spin-slow">
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50" />
              </div>
            </div>
          </div>

          {/* Bio text */}
          <div className="about-bio space-y-5 opacity-0">
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
              I&apos;m a dedicated{" "}
              <span className="text-foreground font-semibold">
                Network Administrator
              </span>{" "}
              with over 2 years of experience designing, installing, and
              maintaining network and data center systems. I specialize in
              building{" "}
              <span className="text-primary font-medium">secure networks</span>,{" "}
              <span className="text-primary font-medium">
                VLAN architectures
              </span>
              , and{" "}
              <span className="text-primary font-medium">
                surveillance systems
              </span>{" "}
              for enterprise environments.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
              From configuring 42U racks and Air Fiber links to monitoring ATC
              communication systems at PCAA, I thrive in high-pressure
              environments where network reliability is mission-critical.
              I&apos;m Huawei HCIA and Google IT certified, with CCNP/CCNA
              training from Corvit System.
            </p>

            {/* Quote */}
            <blockquote className="about-quote border-l-2 border-primary/50 pl-4 py-1 opacity-0">
              <p className="text-sm italic text-muted-foreground/80 font-mono">
                &ldquo;The network is the foundation — everything else runs on
                it.&rdquo;
              </p>
              <cite className="text-xs text-primary/70 mt-1 block not-italic">
                — Ubaidullah Amir
              </cite>
            </blockquote>
          </div>
        </div>

        {/* Highlight tags */}
        <div className="about-tags flex flex-wrap justify-center gap-3">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <span
                key={h.text}
                className="about-tag inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/50 backdrop-blur-sm text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/40 hover:scale-105 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-default opacity-0"
              >
                <Icon className="h-3.5 w-3.5" />
                {h.text}
              </span>
            );
          })}
        </div>

        {/* Stats */}
        <div className="about-stats grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="about-stat group text-center p-6 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm shadow-sm hover:shadow-lg hover:border-primary/30 hover:scale-105 transition-all duration-300 opacity-0"
            >
              <stat.icon className="h-7 w-7 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-4xl font-bold text-primary mb-1">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  triggered={countersTriggered}
                />
              </p>
              <p className="text-sm text-muted-foreground font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
