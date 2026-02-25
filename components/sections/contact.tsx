"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  type FormEvent,
} from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Linkedin,
  Mail,
  Send,
  CheckCircle,
  Loader2,
  MapPin,
  Clock,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/muhammad-ubaidullah-amir",
    label: "LinkedIn",
    handle: "/in/muhammad-ubaidullah-amir",
    hoverBg: "hover:bg-[#0077b5]",
    hoverText: "hover:text-white",
  },
  {
    icon: Mail,
    href: "mailto:ubaidullahcorvit@gmail.com",
    label: "Email",
    handle: "ubaidullahcorvit@gmail.com",
    hoverBg: "hover:bg-primary",
    hoverText: "hover:text-primary-foreground",
  },
];

type SendState = "idle" | "sending" | "sent";

function spawnParticles(btn: HTMLElement) {
  const rect = btn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const colors = [
    "var(--primary)",
    "var(--accent)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
  ];

  for (let i = 0; i < 20; i++) {
    const dot = document.createElement("div");
    dot.style.cssText = `
      position:fixed;left:${cx}px;top:${cy}px;width:${gsap.utils.random(4, 8)}px;
      height:${gsap.utils.random(4, 8)}px;border-radius:50%;
      background:${colors[i % colors.length]};pointer-events:none;z-index:9999;
    `;
    document.body.appendChild(dot);

    const angle = (Math.PI * 2 * i) / 20 + gsap.utils.random(-0.3, 0.3);
    const dist = gsap.utils.random(60, 140);
    gsap.to(dot, {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - gsap.utils.random(20, 60),
      opacity: 0,
      scale: gsap.utils.random(0.3, 0.6),
      duration: gsap.utils.random(0.6, 1),
      ease: "power3.out",
      onComplete: () => dot.remove(),
    });
  }
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [sendState, setSendState] = useState<SendState>("idle");

  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (sendState !== "idle") return;
      setSendState("sending");

      const btn = btnRef.current;
      const progress = progressRef.current;
      if (!btn) {
        setSendState("sent");
        setTimeout(() => setSendState("idle"), 3500);
        return;
      }

      const icon = btn.querySelector(".send-icon");
      const label = btn.querySelector(".send-label");

      const tl = gsap.timeline({
        onComplete: () => {
          setSendState("sent");
          spawnParticles(btn);
          gsap.fromTo(
            btn,
            { scale: 0.92 },
            { scale: 1, duration: 0.5, ease: "elastic.out(1.2, 0.4)" },
          );

          setTimeout(() => {
            setSendState("idle");
            gsap.set([icon, label], { clearProps: "all" });
            gsap.set(progress, { scaleX: 0 });
            if (formRef.current) formRef.current.reset();
          }, 3500);
        },
      });

      tl.to(btn, { scale: 0.96, duration: 0.15, ease: "power2.in" });
      tl.to(
        icon,
        {
          x: 80,
          y: -40,
          rotation: 45,
          opacity: 0,
          scale: 0.2,
          duration: 0.5,
          ease: "power4.in",
        },
        "-=0.05",
      );
      tl.to(
        progress,
        { scaleX: 1, duration: 1.2, ease: "power1.inOut" },
        "-=0.3",
      );
      tl.to(label, { opacity: 0, y: -8, duration: 0.3 }, "-=0.4");
      tl.to(btn, { scale: 1.04, duration: 0.2, ease: "back.out(4)" });
      tl.to(btn, { scale: 0.92, duration: 0.1 });
    },
    [sendState],
  );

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
        ".contact-sep",
        { width: 0 },
        {
          width: "4rem",
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        },
      );

      // Left info panel
      gsap.fromTo(
        ".contact-info",
        { opacity: 0, x: -40, filter: "blur(6px)" },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".contact-grid", start: "top 80%" },
        },
      );

      // Form card
      gsap.fromTo(
        ".contact-form",
        { opacity: 0, x: 40, filter: "blur(6px)" },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".contact-grid", start: "top 80%" },
        },
      );

      // Social links stagger
      gsap.fromTo(
        ".contact-social",
        { opacity: 0, y: 20, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.1,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ".contact-socials", start: "top 88%" },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-36 px-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary/4 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[350px] h-[350px] bg-accent/4 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-6xl space-y-20 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-primary font-mono text-sm tracking-wider uppercase">
            // let&apos;s connect
          </p>
          <h2
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight"
            style={{ perspective: "800px" }}
          >
            Get In Touch
          </h2>
          <Separator
            className="contact-sep bg-primary h-1 rounded-full mx-auto"
            style={{ width: 0 }}
          />
        </div>

        {/* Two column layout */}
        <div className="contact-grid grid grid-cols-1 lg:grid-cols-5 gap-10 items-stretch">
          {/* Left: Info panel */}
          <div className="contact-info lg:col-span-2 opacity-0 flex flex-col">
            <div className="rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm shadow-xl shadow-primary/5 p-6 sm:p-8 flex flex-col flex-1 space-y-6">
              {/* Intro text */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold">Let&apos;s work together</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Have a project in mind or just want to chat? I&apos;m always
                  open to discussing new opportunities and interesting ideas.
                </p>
              </div>

              {/* Quick info cards */}
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-background/40">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground/60 font-mono">
                      location
                    </p>
                    <p className="text-sm font-semibold">Lahore, Pakistan</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-background/40">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground/60 font-mono">
                      response_time
                    </p>
                    <p className="text-sm font-semibold">Usually within 24h</p>
                  </div>
                </div>
              </div>

              {/* Availability indicator */}
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-primary/20 bg-primary/[0.04]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
                </span>
                <span className="text-sm font-medium text-primary/80">
                  Available for freelance work
                </span>
              </div>

              {/* Social links */}
              <div className="contact-socials space-y-2.5 mt-auto">
                <p className="text-xs font-mono text-muted-foreground/50 uppercase tracking-wider">
                  find me on
                </p>
                <div className="flex gap-3">
                  {socials.map((s, i) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={i}
                        href={s.href}
                        target={
                          s.href.startsWith("mailto") ? undefined : "_blank"
                        }
                        rel={
                          s.href.startsWith("mailto")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className={`contact-social opacity-0 group flex items-center justify-center w-11 h-11 rounded-xl border border-border/50 bg-background/40 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${s.hoverBg} ${s.hoverText}`}
                        title={s.label}
                      >
                        <Icon className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact-form lg:col-span-3 opacity-0 flex flex-col">
            <div className="rounded-2xl border border-border/40 bg-card/50 backdrop-blur-sm overflow-hidden shadow-xl shadow-primary/5 flex flex-col flex-1">
              {/* Form header */}
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-border/30 bg-muted/20">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                  <div className="w-3 h-3 rounded-full bg-green-400/70" />
                </div>
                <span className="ml-3 text-xs font-mono text-muted-foreground/60">
                  new_message.msg
                </span>
              </div>

              {/* Form body */}
              <div className="p-6 sm:p-8">
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium font-mono text-foreground/70"
                      >
                        Name<span className="text-primary">*</span>
                      </label>
                      <div className="relative">
                        <Input
                          id="name"
                          placeholder="Your name"
                          required
                          disabled={sendState !== "idle"}
                          className="transition-all duration-300 focus:shadow-lg focus:shadow-primary/10 focus:border-primary/50 bg-background/50 peer disabled:opacity-50 disabled:cursor-not-allowed h-12 px-4 text-base"
                        />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-gradient-to-r from-primary to-accent peer-focus:w-full transition-all duration-500 rounded-full" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium font-mono text-foreground/70"
                      >
                        Email<span className="text-primary">*</span>
                      </label>
                      <div className="relative">
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          required
                          disabled={sendState !== "idle"}
                          className="transition-all duration-300 focus:shadow-lg focus:shadow-primary/10 focus:border-primary/50 bg-background/50 peer disabled:opacity-50 disabled:cursor-not-allowed h-12 px-4 text-base"
                        />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-gradient-to-r from-primary to-accent peer-focus:w-full transition-all duration-500 rounded-full" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="subject"
                      className="text-sm font-medium font-mono text-foreground/70"
                    >
                      Subject
                    </label>
                    <div className="relative">
                      <Input
                        id="subject"
                        placeholder="What's this about?"
                        disabled={sendState !== "idle"}
                        className="transition-all duration-300 focus:shadow-lg focus:shadow-primary/10 focus:border-primary/50 bg-background/50 peer disabled:opacity-50 disabled:cursor-not-allowed h-12 px-4 text-base"
                      />
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-gradient-to-r from-primary to-accent peer-focus:w-full transition-all duration-500 rounded-full" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-medium font-mono text-foreground/70"
                    >
                      Message<span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <Textarea
                        id="message"
                        placeholder="Tell me about your project..."
                        rows={5}
                        required
                        disabled={sendState !== "idle"}
                        className="transition-all duration-300 focus:shadow-lg focus:shadow-primary/10 focus:border-primary/50 resize-none bg-background/50 peer disabled:opacity-50 disabled:cursor-not-allowed p-4 text-base"
                      />
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-gradient-to-r from-primary to-accent peer-focus:w-full transition-all duration-500 rounded-full" />
                    </div>
                  </div>

                  {/* Send button */}
                  <button
                    ref={btnRef}
                    type="submit"
                    disabled={sendState !== "idle"}
                    className="relative w-full h-12 rounded-xl font-semibold text-sm overflow-hidden group cursor-pointer disabled:cursor-not-allowed transition-all duration-300 bg-primary text-primary-foreground hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md"
                  >
                    {/* Progress bar underlay */}
                    <div
                      ref={progressRef}
                      className="absolute inset-0 bg-accent/30 origin-left scale-x-0"
                    />

                    {/* Hover sweep */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />

                    {/* Content */}
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {sendState === "sent" ? (
                        <span className="flex items-center gap-2 animate-in fade-in zoom-in-75 duration-300">
                          <CheckCircle className="h-5 w-5" />
                          Message Sent!
                        </span>
                      ) : sendState === "sending" ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span className="send-label">Sending...</span>
                        </span>
                      ) : (
                        <>
                          <Send className="send-icon h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                          <span className="send-label">Send Message</span>
                          <span className="absolute right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 text-primary-foreground/60">
                            →
                          </span>
                        </>
                      )}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
