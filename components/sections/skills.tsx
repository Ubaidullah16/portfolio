"use client";

import { useEffect, useRef } from "react";
import { Separator } from "@/components/ui/separator";
import { Wifi, Server, Shield, Wrench, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: "Networking",
    icon: Wifi,
    skills: ["Routers", "Switches", "VLANs", "QoS", "Firewalls", "TCP/IP"],
  },
  {
    title: "Wireless & ISP",
    icon: Server,
    skills: [
      "Ubiquiti UniFi",
      "UISP Dashboard",
      "Air Fiber",
      "Access Points",
      "Site Surveys",
      "PtP Links",
    ],
  },
  {
    title: "Systems & Security",
    icon: Shield,
    skills: [
      "Windows Server",
      "Linux",
      "IP Cameras",
      "NVR Config",
      "CCTV Integration",
      "System Install",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      "Microsoft Office",
      "Network Monitoring",
      "Wireshark",
      "Packet Tracer",
      "Git",
      "Documentation",
    ],
  },
];

const allSkills = skillCategories.flatMap((c) => c.skills);

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading chars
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

      // Separator
      gsap.fromTo(
        ".skills-separator",
        { width: 0 },
        {
          width: "4rem",
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        },
      );

      // Category blocks stagger in
      gsap.fromTo(
        ".skill-category",
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.15,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: ".skills-grid", start: "top 82%" },
        },
      );

      // Individual skill pills pop in
      gsap.fromTo(
        ".skill-pill",
        { opacity: 0, scale: 0, y: 15 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.03,
          duration: 0.4,
          ease: "back.out(3)",
          scrollTrigger: { trigger: ".skills-grid", start: "top 72%" },
        },
      );

      // Orbit rings spin
      gsap.to(".orbit-ring", {
        rotation: 360,
        duration: 30,
        repeat: -1,
        ease: "none",
        transformOrigin: "center center",
      });

      gsap.to(".orbit-ring-reverse", {
        rotation: -360,
        duration: 24,
        repeat: -1,
        ease: "none",
        transformOrigin: "center center",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-36 px-6 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/4 rounded-full blur-[180px] pointer-events-none" />

      <div className="mx-auto max-w-6xl space-y-20 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-primary font-mono text-sm tracking-wider uppercase">
            // what i use
          </p>
          <h2
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight"
            style={{ perspective: "800px" }}
          >
            Skills & Technologies
          </h2>
          <Separator
            className="skills-separator bg-primary h-1 rounded-full mx-auto"
            style={{ width: 0 }}
          />
          <p className="text-muted-foreground max-w-lg mx-auto text-base">
            The tools and technologies I use to bring ideas to life
          </p>
        </div>

        {/* Orbit visual */}
        <div className="relative flex justify-center py-4">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56">
            <div className="orbit-ring absolute inset-0 rounded-full border border-dashed border-primary/15" />
            <div className="orbit-ring-reverse absolute inset-4 rounded-full border border-dashed border-accent/15" />
            <div className="orbit-ring absolute inset-8 rounded-full border border-dashed border-primary/10" />
            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="p-5 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/40 shadow-xl">
                <Sparkles className="h-10 w-10 text-primary" />
              </div>
            </div>
            {/* Orbiting dots */}
            <div className="orbit-ring absolute inset-0">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-primary shadow-lg shadow-primary/50" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-accent shadow-lg shadow-accent/50" />
            </div>
            <div className="orbit-ring-reverse absolute inset-4">
              <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary/70" />
              <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent/70" />
            </div>
          </div>
        </div>

        {/* Skills grid — 4 quadrants */}
        <div className="skills-grid grid grid-cols-1 sm:grid-cols-2 gap-5">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="skill-category group relative p-6 sm:p-7 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm shadow-sm hover:border-primary/30 hover:shadow-lg hover:bg-card/90 transition-all duration-500 opacity-0 overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  {/* Category header */}
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-[10px] font-mono text-primary/30 font-bold select-none">
                      0{idx + 1}
                    </span>
                    <div className="p-2.5 rounded-xl bg-primary/8 group-hover:bg-primary/15 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/10 group-hover:scale-110">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold group-hover:text-primary transition-colors duration-300">
                      {cat.title}
                    </h3>
                  </div>

                  {/* Skill pills */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="skill-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-border/50 bg-background/60 backdrop-blur-sm text-foreground/80 hover:text-primary hover:border-primary/40 hover:bg-primary/8 hover:shadow-md hover:shadow-primary/10 hover:-translate-y-0.5 hover:scale-105 transition-all duration-300 cursor-default opacity-0"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom ticker */}
        <div className="relative overflow-hidden py-4 rounded-xl border border-border/30 bg-card/20 backdrop-blur-sm">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-card/80 to-transparent z-10 rounded-l-xl" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-card/80 to-transparent z-10 rounded-r-xl" />
          <div className="flex animate-marquee whitespace-nowrap">
            {[...allSkills, ...allSkills].map((skill, i) => (
              <span
                key={i}
                className="mx-6 text-xs font-mono text-muted-foreground/40"
              >
                {skill}
                <span className="ml-6 text-primary/20">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
