"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, FolderOpen, Sparkles } from "lucide-react";
import gsap from "gsap";

const roles = [
  "Network Administrator",
  "NOC Engineer",
  "Data Center Specialist",
  "IT Infrastructure Pro",
  "Cisco & Huawei Certified",
];

const scrambleChars = "!<>-_\\/[]{}—=+*^?#________";

function useTextScramble(texts: string[], interval = 3000) {
  const [display, setDisplay] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let frame = 0;
    let frameRequest: number;
    const target = texts[currentIndex];
    const length = target.length;
    const totalFrames = length * 2;

    const update = () => {
      let output = "";
      const progress = frame / totalFrames;

      for (let i = 0; i < length; i++) {
        if (i < length * progress) {
          output += target[i];
        } else {
          output +=
            scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
        }
      }

      setDisplay(output);
      frame++;

      if (frame <= totalFrames) {
        frameRequest = requestAnimationFrame(update);
      } else {
        setDisplay(target);
        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }, interval);
      }
    };

    frameRequest = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameRequest);
  }, [currentIndex, texts, interval]);

  return display;
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const orbRef1 = useRef<HTMLDivElement>(null);
  const orbRef2 = useRef<HTMLDivElement>(null);
  const orbRef3 = useRef<HTMLDivElement>(null);
  const contactBtnRef = useRef<HTMLAnchorElement>(null);
  const projectsBtnRef = useRef<HTMLAnchorElement>(null);
  const scrambledRole = useTextScramble(roles, 2500);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Badge entrance — runs once
      gsap.fromTo(
        badgeRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.1 },
      );

      // Floating orbs animation
      gsap.to(orbRef1.current, {
        y: -30,
        x: 20,
        duration: 4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(orbRef2.current, {
        y: 20,
        x: -30,
        duration: 5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1,
      });
      gsap.to(orbRef3.current, {
        y: -15,
        x: 15,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 2,
      });

      // Name: chars fly in from random positions with 3D rotation
      if (nameRef.current) {
        const text = nameRef.current.textContent || "";
        nameRef.current.innerHTML = text
          .split("")
          .map((char, i) =>
            char === " "
              ? `<span class="inline-block">&nbsp;</span>`
              : `<span class="split-char inline-block" style="opacity:0" data-index="${i}">${char}</span>`,
          )
          .join("");

        const chars = nameRef.current.querySelectorAll(".split-char");
        chars.forEach((char) => {
          const el = char as HTMLElement;
          gsap.set(el, {
            opacity: 0,
            y: gsap.utils.random(-100, 100),
            x: gsap.utils.random(-50, 50),
            rotateX: gsap.utils.random(-180, 180),
            rotateY: gsap.utils.random(-90, 90),
            scale: 0,
          });
        });

        gsap.to(chars, {
          opacity: 1,
          y: 0,
          x: 0,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          stagger: { each: 0.05, from: "center" },
          duration: 1,
          ease: "back.out(2)",
          delay: 0.2,
        });

        // After initial animation, add continuous subtle float per character
        chars.forEach((char, i) => {
          gsap.to(char, {
            y: gsap.utils.random(-5, 5),
            x: gsap.utils.random(-1, 1),
            rotation: gsap.utils.random(-2, 2),
            duration: gsap.utils.random(2, 3.5),
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: 1.5 + i * 0.08,
          });
        });
      }

      // Subtitle container
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, scale: 0.8, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.5)",
          delay: 1.2,
        },
      );

      // Description with letter-by-letter reveal
      gsap.fromTo(
        descRef.current,
        { opacity: 0, y: 40, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
          delay: 1.6,
        },
      );

      // Buttons with spring
      gsap.fromTo(
        btnsRef.current,
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          delay: 2.0,
        },
      );

      // Contact Me button hover with GSAP
      const cBtn = contactBtnRef.current;
      if (cBtn) {
        const isDark = () =>
          document.documentElement.classList.contains("dark");
        const onEnter = () => {
          gsap.to(cBtn, {
            backgroundColor: isDark() ? "#ffffff" : "#000000",
            color: isDark() ? "#0a0f1a" : "#ffffff",
            borderColor: isDark() ? "#ffffff" : "#000000",
            scale: 1.05,
            y: -3,
            boxShadow: isDark()
              ? "0 8px 30px rgba(255,255,255,0.2)"
              : "0 8px 30px rgba(0,0,0,0.25)",
            duration: 0.35,
            ease: "power2.out",
          });
        };
        const onLeave = () => {
          gsap.to(cBtn, {
            backgroundColor: "transparent",
            color: "",
            borderColor: "",
            scale: 1,
            y: 0,
            boxShadow: "0 0 0 transparent",
            duration: 0.35,
            ease: "power2.out",
            clearProps: "color",
          });
        };
        cBtn.addEventListener("mouseenter", onEnter);
        cBtn.addEventListener("mouseleave", onLeave);
      }

      // View Projects button hover with GSAP
      const vpBtn = projectsBtnRef.current;
      if (vpBtn) {
        const onEnter = () => {
          gsap.to(vpBtn, {
            scale: 1.05,
            y: -3,
            boxShadow:
              "0 8px 30px color-mix(in srgb, var(--primary) 35%, transparent)",
            duration: 0.35,
            ease: "power2.out",
          });
          gsap.to(vpBtn.querySelector(".btn-arrow"), {
            x: 4,
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        };
        const onLeave = () => {
          gsap.to(vpBtn, {
            scale: 1,
            y: 0,
            boxShadow:
              "0 0 20px color-mix(in srgb, var(--primary) 30%, transparent), 0 0 60px color-mix(in srgb, var(--primary) 10%, transparent)",
            duration: 0.35,
            ease: "power2.out",
          });
          gsap.to(vpBtn.querySelector(".btn-arrow"), {
            x: 0,
            opacity: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        };
        vpBtn.addEventListener("mouseenter", onEnter);
        vpBtn.addEventListener("mouseleave", onLeave);
      }

      // Scroll indicator bounce
      gsap.to(".scroll-indicator", {
        y: 10,
        duration: 1.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 2.5,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          ref={orbRef1}
          className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] animate-blob"
        />
        <div
          ref={orbRef2}
          className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] animate-blob"
          style={{ animationDelay: "-4s" }}
        />
        <div
          ref={orbRef3}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] animate-blob"
          style={{ animationDelay: "-2s" }}
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative max-w-4xl text-center space-y-8 z-10">
        {/* Status badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium opacity-0"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          Available for work
        </div>

        <h1
          ref={nameRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter glow-text whitespace-nowrap"
          style={{ perspective: "1000px" }}
        >
          Ubaidullah Amir
        </h1>

        <div ref={subtitleRef} className="opacity-0">
          <div className="inline-flex items-center gap-3 text-xl sm:text-2xl md:text-3xl font-mono">
            <Sparkles className="h-5 w-5 text-accent" />
            <span className="gradient-text font-bold min-w-[280px] sm:min-w-[340px] text-left">
              {scrambledRole}
            </span>
            <span className="typewriter-cursor" />
          </div>
        </div>

        <p
          ref={descRef}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed opacity-0"
        >
          I design and manage{" "}
          <span className="text-primary font-semibold">secure networks</span>,{" "}
          <span className="text-accent font-semibold">data centers</span>, and
          IT infrastructure. Skilled in Cisco, Huawei, and Ubiquiti systems —
          keeping critical systems running 24/7.
        </p>

        <div
          ref={btnsRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 opacity-0"
        >
          <a
            ref={projectsBtnRef}
            href="#projects"
            className="relative inline-flex items-center justify-center gap-2 text-base font-medium px-8 py-4 rounded-lg bg-primary text-primary-foreground glow-emerald btn-sweep cursor-pointer"
          >
            <FolderOpen className="h-5 w-5 relative z-10" />
            <span className="relative z-10">View Projects</span>
            <span className="btn-arrow relative z-10 opacity-0 -ml-1">→</span>
          </a>
          <a
            ref={contactBtnRef}
            href="#contact"
            className="relative inline-flex items-center justify-center gap-2 text-base font-medium px-8 py-4 rounded-lg border-2 border-foreground/20 bg-foreground/5 text-foreground btn-sweep cursor-pointer hover:border-foreground/40"
          >
            <ArrowDown className="h-5 w-5 relative z-10" />
            <span className="relative z-10">Contact Me</span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50">
        <span className="text-xs font-mono uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-5 h-8 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
}
