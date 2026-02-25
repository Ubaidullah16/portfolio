"use client";

import { useEffect, useRef } from "react";
import { Separator } from "@/components/ui/separator";
import {
  Download,
  FileText,
  Award,
  GraduationCap,
  Briefcase,
  Shield,
  ArrowUpRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const credentials = [
  {
    icon: Briefcase,
    title: "2+ Years",
    subtitle: "Network Experience",
    detail: "Data Centers · NOC · Infrastructure",
  },
  {
    icon: Award,
    title: "HCIA Certified",
    subtitle: "Huawei ICT Associate",
    detail: "Network · Routing · Switching",
  },
  {
    icon: GraduationCap,
    title: "BBIT",
    subtitle: "Virtual University of Pakistan",
    detail: "Business & Information Technology",
  },
  {
    icon: Shield,
    title: "CCNP Trained",
    subtitle: "Corvit System",
    detail: "Cisco · Routing · Switching · Security",
  },
];

const resumePreviewLines = [
  { label: "MUHAMMAD UBAIDULLAH AMIR", type: "name" },
  { label: "Network Administrator", type: "role" },
  { label: "", type: "spacer" },
  { label: "EXPERIENCE", type: "heading" },
  { label: "Nazar Jan Mall — Network Administrator", type: "entry" },
  { label: "PCAA — NOC Engineer", type: "entry" },
  { label: "Corvit System — Lab Attender", type: "entry" },
  { label: "Crown Computers — Repair Technician", type: "entry" },
  { label: "", type: "spacer" },
  { label: "SKILLS", type: "heading" },
  { label: "Routers · Switches · VLANs · Firewalls · QoS", type: "entry" },
  { label: "Ubiquiti UniFi · UISP · Air Fiber", type: "entry" },
  { label: "Windows · Linux · IP Cameras · NVR", type: "entry" },
  { label: "", type: "spacer" },
  { label: "CERTIFICATIONS", type: "heading" },
  { label: "HCIA — Huawei Certified ICT Associate", type: "entry" },
  { label: "Google IT Support — Coursera", type: "entry" },
  { label: "CCNP / CCNA — Corvit System", type: "entry" },
  { label: "", type: "spacer" },
  { label: "EDUCATION", type: "heading" },
  { label: "BBIT — Virtual University of Pakistan", type: "entry" },
  { label: "ICS — The Reader Group of College", type: "entry" },
];

export function Resume() {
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
        ".resume-sep",
        { width: 0 },
        {
          width: "4rem",
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        },
      );

      // Document mockup
      gsap.fromTo(
        ".resume-doc",
        { opacity: 0, y: 50, rotateY: -8, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".resume-doc", start: "top 85%" },
        },
      );

      // Document lines stagger
      gsap.fromTo(
        ".doc-line",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.04,
          duration: 0.3,
          ease: "power2.out",
          scrollTrigger: { trigger: ".resume-doc", start: "top 80%" },
        },
      );

      // Credential cards
      gsap.fromTo(
        ".resume-cred",
        { opacity: 0, x: 40, filter: "blur(6px)" },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: ".resume-creds", start: "top 80%" },
        },
      );

      // Download CTA
      gsap.fromTo(
        ".resume-cta",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".resume-cta", start: "top 90%" },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="resume"
      className="py-36 px-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-primary/4 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-accent/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-6xl space-y-20 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-primary font-mono text-sm tracking-wider uppercase">
            // my credentials
          </p>
          <h2
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight"
            style={{ perspective: "800px" }}
          >
            Resume
          </h2>
          <Separator
            className="resume-sep bg-primary h-1 rounded-full mx-auto"
            style={{ width: 0 }}
          />
        </div>

        {/* Main content: doc preview + credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* Document mockup */}
          <div
            className="resume-doc opacity-0 flex flex-col"
            style={{ perspective: "800px" }}
          >
            <div className="relative rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm overflow-hidden shadow-2xl shadow-primary/5 flex flex-col flex-1">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/30 bg-muted/30">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                  <div className="w-3 h-3 rounded-full bg-green-400/70" />
                </div>
                <div className="flex items-center gap-1.5 ml-3 text-xs text-muted-foreground font-mono">
                  <FileText className="h-3 w-3" />
                  resume_ubaidullah_amir.pdf
                </div>
              </div>

              {/* Document content */}
              <div className="p-6 sm:p-8 space-y-1 flex-1">
                {resumePreviewLines.map((line, i) => {
                  if (line.type === "spacer")
                    return <div key={i} className="doc-line h-4 opacity-0" />;
                  if (line.type === "name")
                    return (
                      <p
                        key={i}
                        className="doc-line text-lg font-bold tracking-wide gradient-text opacity-0"
                      >
                        {line.label}
                      </p>
                    );
                  if (line.type === "role")
                    return (
                      <p
                        key={i}
                        className="doc-line text-sm text-primary/70 font-medium font-mono opacity-0"
                      >
                        {line.label}
                      </p>
                    );
                  if (line.type === "heading")
                    return (
                      <p
                        key={i}
                        className="doc-line text-[11px] font-bold tracking-[0.2em] text-primary/50 uppercase pt-1 opacity-0"
                      >
                        {line.label}
                      </p>
                    );
                  return (
                    <p
                      key={i}
                      className="doc-line text-sm text-muted-foreground opacity-0"
                    >
                      {line.label}
                    </p>
                  );
                })}
              </div>

              {/* Blur overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-card/90 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Credentials + CTA */}
          <div className="flex flex-col space-y-6">
            {/* Credential cards */}
            <div className="resume-creds space-y-4">
              {credentials.map((cred, i) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={i}
                    className="resume-cred opacity-0 group flex items-center gap-5 p-5 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm shadow-sm hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-400 cursor-default"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/15 group-hover:scale-105 transition-all duration-300">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <h3 className="text-lg font-bold group-hover:text-primary transition-colors duration-300">
                          {cred.title}
                        </h3>
                        <span className="text-sm text-muted-foreground">
                          {cred.subtitle}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-muted-foreground/60 mt-0.5">
                        {cred.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Download CTA */}
            <div className="resume-cta opacity-0 p-6 rounded-2xl border border-dashed border-primary/30 bg-primary/[0.03] backdrop-blur-sm mt-auto">
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Want the full picture? Download my resume for a complete
                breakdown of my work history, skills, and certifications.
              </p>
              <a
                href="/Muhammad Ubaidullah Amir Resume.pdf"
                download
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm glow-emerald group transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Download className="h-4 w-4 group-hover:animate-bounce" />
                <span>Download Resume</span>
                <ArrowUpRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
