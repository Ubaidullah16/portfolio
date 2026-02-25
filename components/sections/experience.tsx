"use client";

import { useEffect, useRef } from "react";
import { Separator } from "@/components/ui/separator";
import { Briefcase, MapPin, CalendarDays, Rocket } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    company: "Nazar Jan Mall",
    role: "Network Administrator (Project)",
    period: "Dec 2024 – May 2025",
    location: "Quetta, Pakistan",
    description:
      "Handled the complete setup of the mall's data center and network infrastructure from scratch.",
    achievements: [
      "Installed a 42U rack and organized servers, switches, and power units",
      "Set up routers and switches using Ubiquiti UniFi / UISP",
      "Created VLANs to segregate office, shops, and CCTV traffic",
      "Set up Air Fiber wireless links between locations",
      "Installed and configured IP cameras and NVRs for mall security",
      "Fixed network and CCTV issues and kept systems running smoothly",
      "Prepared network documentation for future reference",
    ],
    stack: ["Ubiquiti UniFi", "UISP", "VLANs", "Air Fiber", "NVR", "CCTV"],
  },
  {
    company: "PCAA",
    role: "NOC Engineer",
    period: "Aug 2024 – Dec 2024",
    location: "Lahore, Pakistan",
    description:
      "Monitored ATC communication systems ensuring continuous and reliable contact with aircraft.",
    achievements: [
      "Monitored ATC communication systems for continuous aircraft contact",
      "Handled multiple communication links and responded quickly to issues",
      "Switched to backup communication media during faults",
      "Worked in high-pressure situations where reliability is critical",
      "Maintained incident logs and daily operational records",
      "Coordinated with PTCL for testing and issue resolution",
    ],
    stack: ["NOC Monitoring", "ATC Systems", "Incident Logs", "PTCL"],
  },
  {
    company: "Corvit System Lahore",
    role: "Lab Attender",
    period: "Aug 2023 – Aug 2024",
    location: "Lahore, Pakistan",
    description:
      "Maintained the networking lab and supported students in CCNA/CCNP training sessions.",
    achievements: [
      "Maintained networking lab and prepared equipment for training",
      "Set up routers, switches, and lab devices for hands-on practice",
      "Assisted students with configurations and troubleshooting",
      "Guided students about certifications and IT career paths",
    ],
    stack: ["Cisco Routers", "Switches", "Packet Tracer", "CCNA/CCNP"],
  },
  {
    company: "Crown Computers",
    role: "Computer Repair Technician",
    period: "Jan 2023 – Aug 2023",
    location: "Lahore, Pakistan",
    description:
      "Repaired desktop computers and laptops, diagnosed hardware/software issues, and provided customer support.",
    achievements: [
      "Repaired desktop computers and laptops",
      "Installed and reinstalled Windows and required software",
      "Diagnosed hardware and software issues and resolved them",
      "Assisted customers with basic system setup and support",
    ],
    stack: ["Windows", "Hardware Repair", "Diagnostics", "Customer Support"],
  },
];

export function Experience() {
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
        ".exp-separator",
        { width: 0 },
        {
          width: "4rem",
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        },
      );

      // Timeline line draws
      gsap.fromTo(
        ".exp-timeline-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: { trigger: ".exp-timeline", start: "top 80%" },
        },
      );

      // Timeline dots
      gsap.fromTo(
        ".exp-dot",
        { scale: 0 },
        {
          scale: 1,
          stagger: 0.3,
          duration: 0.5,
          ease: "back.out(3)",
          scrollTrigger: { trigger: ".exp-timeline", start: "top 78%" },
        },
      );

      // Cards alternate slide in
      document.querySelectorAll(".exp-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: i % 2 === 0 ? -50 : 50,
            filter: "blur(6px)",
          },
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%" },
          },
        );
      });

      // Achievement bullets
      gsap.fromTo(
        ".exp-achievement",
        { opacity: 0, x: -15 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.05,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: { trigger: ".exp-timeline", start: "top 65%" },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-36 px-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary/4 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[350px] h-[350px] bg-accent/4 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-5xl space-y-20 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-primary font-mono text-sm tracking-wider uppercase">
            // where i worked
          </p>
          <h2
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight"
            style={{ perspective: "800px" }}
          >
            Experience
          </h2>
          <Separator
            className="exp-separator bg-primary h-1 rounded-full mx-auto"
            style={{ width: 0 }}
          />
        </div>

        {/* Timeline */}
        <div className="exp-timeline relative">
          {/* Center line — visible on md+ */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2">
            <div
              className="exp-timeline-line w-px h-full origin-top"
              style={{
                background:
                  "linear-gradient(180deg, var(--primary), var(--accent), transparent)",
              }}
            />
          </div>

          {/* Left line — visible on mobile */}
          <div className="md:hidden absolute left-5 top-0 bottom-0">
            <div
              className="exp-timeline-line w-px h-full origin-top"
              style={{
                background:
                  "linear-gradient(180deg, var(--primary), var(--accent), transparent)",
              }}
            />
          </div>

          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <div key={idx} className="relative flex items-start">
                  {/* Mobile dot */}
                  <div className="md:hidden absolute left-5 top-6 -translate-x-1/2 z-20">
                    <div className="exp-dot w-4 h-4 rounded-full border-[2.5px] border-primary bg-background flex items-center justify-center scale-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    </div>
                  </div>

                  {/* Desktop dot — center */}
                  <div className="hidden md:block absolute left-1/2 top-6 -translate-x-1/2 z-20">
                    <div className="exp-dot w-5 h-5 rounded-full border-[2.5px] border-primary bg-background flex items-center justify-center scale-0 shadow-lg shadow-primary/20">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                  </div>

                  {/* Card layout */}
                  <div
                    className={`exp-card w-full pl-12 md:pl-0 opacity-0 ${
                      isLeft
                        ? "md:pr-[calc(50%+2rem)]"
                        : "md:pl-[calc(50%+2rem)]"
                    }`}
                  >
                    <div className="group p-6 sm:p-8 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm shadow-sm hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                      {/* Period badge */}
                      <div className="flex items-center gap-2 mb-3 text-xs font-mono text-primary/70">
                        <CalendarDays className="h-3 w-3" />
                        <span>{exp.period}</span>
                        <span className="text-border">·</span>
                        <MapPin className="h-3 w-3" />
                        <span>{exp.location}</span>
                      </div>

                      {/* Company + Role */}
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                        {exp.company}
                      </h3>
                      <p className="text-sm font-medium text-primary/80 flex items-center gap-1.5 mt-1">
                        <Briefcase className="h-3.5 w-3.5 shrink-0" />
                        {exp.role}
                      </p>

                      {/* Description */}
                      <p className="text-base text-muted-foreground leading-relaxed mt-3">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div className="mt-4 space-y-2">
                        {exp.achievements.map((a, j) => (
                          <div
                            key={j}
                            className="exp-achievement flex gap-2 text-sm sm:text-base text-muted-foreground/85 leading-relaxed opacity-0"
                          >
                            <Rocket className="h-3.5 w-3.5 text-primary mt-1 shrink-0" />
                            <span>{a}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium border border-border/40 bg-background/50 text-foreground/60 hover:text-primary hover:border-primary/30 transition-colors cursor-default"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
