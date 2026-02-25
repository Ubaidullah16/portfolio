"use client";

import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Building2,
  Monitor,
  Shield,
  Radio,
  Server,
  Network,
  Wifi,
  Activity,
  CheckCircle2,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Mall Data Center & Network",
    location: "Nazar Jan Mall, Quetta",
    status: "Operational",
    description:
      "Complete data center and network setup. Installed 42U rack with servers, switches, and power units. Configured Ubiquiti UniFi/UISP for routing and switching with VLANs for office, shops, and CCTV segregation.",
    tech: ["Ubiquiti UniFi", "UISP", "VLANs", "42U Rack", "Air Fiber"],
    metrics: { devices: "50+", uptime: "99.8%", vlans: "6" },
    icon: Building2,
    color: "from-emerald-500/20 to-teal-500/10",
    accent: "text-emerald-500",
  },
  {
    title: "ATC Communication Monitoring",
    location: "PCAA, Lahore",
    status: "Mission Critical",
    description:
      "NOC engineer monitoring Air Traffic Control communication systems. Ensured continuous contact with aircraft, handled multiple communication links, and switched to backup media during faults.",
    tech: ["NOC Monitoring", "ATC Systems", "Backup Media", "Incident Logs"],
    metrics: { links: "12+", response: "<2min", coverage: "24/7" },
    icon: Radio,
    color: "from-cyan-500/20 to-blue-500/10",
    accent: "text-cyan-500",
  },
  {
    title: "Mall Surveillance System",
    location: "Nazar Jan Mall, Quetta",
    status: "Operational",
    description:
      "Comprehensive IP camera and NVR surveillance system. Configured CCTV integration with dedicated VLANs for security traffic isolation and 24/7 recording with remote access.",
    tech: ["IP Cameras", "NVR", "CCTV", "VLANs", "Remote Access"],
    metrics: { cameras: "30+", storage: "8TB", recording: "24/7" },
    icon: Shield,
    color: "from-violet-500/20 to-purple-500/10",
    accent: "text-violet-500",
  },
  {
    title: "Wireless PtP Link Deployment",
    location: "Nazar Jan Mall Complex",
    status: "Operational",
    description:
      "Air Fiber point-to-point wireless links between multiple locations. Performed site surveys, antenna alignment, and throughput testing for reliable high-bandwidth connections.",
    tech: ["Air Fiber", "PtP Links", "Site Survey", "Antenna Alignment"],
    metrics: { links: "4", bandwidth: "1Gbps", range: "2km" },
    icon: Network,
    color: "from-amber-500/20 to-orange-500/10",
    accent: "text-amber-500",
  },
  {
    title: "Networking Lab Infrastructure",
    location: "Corvit System, Lahore",
    status: "Active",
    description:
      "Maintained and managed the networking lab. Set up routers, switches, and lab devices for CCNA/CCNP training sessions. Assisted students with configurations and troubleshooting.",
    tech: ["Cisco Routers", "Switches", "Packet Tracer", "Lab Setup"],
    metrics: { devices: "20+", students: "100+", labs: "Daily" },
    icon: Server,
    color: "from-rose-500/20 to-pink-500/10",
    accent: "text-rose-500",
  },
  {
    title: "Enterprise Network Documentation",
    location: "Multiple Sites",
    status: "Maintained",
    description:
      "Comprehensive network documentation including topology diagrams, IP address schemes, VLAN assignments, and troubleshooting guides. Maintained incident logs and daily operational records.",
    tech: ["Network Diagrams", "IP Schemes", "VLAN Docs", "Incident Logs"],
    metrics: { docs: "25+", diagrams: "10+", updates: "Weekly" },
    icon: Monitor,
    color: "from-blue-500/20 to-indigo-500/10",
    accent: "text-blue-500",
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading char animation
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
        ".projects-separator",
        { width: 0 },
        {
          width: "4rem",
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        },
      );

      // Project cards stagger in
      gsap.fromTo(
        ".project-card",
        {
          opacity: 0,
          y: 40,
          filter: "blur(6px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".projects-grid",
            start: "top 85%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-36 px-6 relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-[200px] pointer-events-none" />

      <div className="mx-auto max-w-6xl space-y-20 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-primary font-mono text-sm tracking-wider uppercase">
            // infrastructure deployed
          </p>
          <h2
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight"
            style={{ perspective: "800px" }}
          >
            Network Deployments
          </h2>
          <Separator
            className="projects-separator bg-primary h-1 rounded-full mx-auto"
            style={{ width: 0 }}
          />
        </div>

        {/* Project grid */}
        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => {
            const Icon = project.icon;
            const metricEntries = Object.entries(project.metrics);
            return (
              <div
                key={project.title}
                className="project-card group opacity-0 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 transition-all duration-500 overflow-hidden flex flex-col"
              >
                {/* Card header — network status panel */}
                <div
                  className={`relative bg-gradient-to-br ${project.color} p-5`}
                >
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="relative z-10 flex items-start justify-between">
                    <div className="space-y-2">
                      {/* Status indicator */}
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400/60" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                        </span>
                        <span className="text-[11px] font-mono font-medium text-green-600 dark:text-green-400">
                          {project.status}
                        </span>
                      </div>
                      {/* Location */}
                      <p className="text-xs font-mono text-foreground/40">
                        {project.location}
                      </p>
                      {/* Metrics row */}
                      <div className="flex gap-4 pt-1">
                        {metricEntries.map(([key, val]) => (
                          <div key={key} className="text-center">
                            <p className="text-sm font-bold text-foreground/70">
                              {val}
                            </p>
                            <p className="text-[9px] font-mono text-foreground/30 uppercase tracking-wider">
                              {key}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-background/70 backdrop-blur-sm border border-border/30 shadow-lg group-hover:scale-110 transition-transform duration-500">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 flex flex-col flex-1 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {project.description}
                  </p>

                  {/* Tech used */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <Badge
                        key={t}
                        variant="outline"
                        className="text-xs border-border/50 hover:border-primary/40 hover:text-primary transition-colors"
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
