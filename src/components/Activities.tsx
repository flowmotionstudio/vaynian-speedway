"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const activities = [
  {
    name: "Go Karting",
    description: "High-speed laps on a pro-grade track",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-14 h-14">
        <circle cx="20" cy="58" r="10" stroke="currentColor" strokeWidth="2" />
        <circle cx="20" cy="58" r="4" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <circle cx="60" cy="58" r="10" stroke="currentColor" strokeWidth="2" />
        <circle cx="60" cy="58" r="4" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <path d="M10 52 L25 32 L60 30 L70 48" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        <path d="M35 30 L33 18 L45 16 L43 30" stroke="currentColor" strokeWidth="2" fill="none" />
        <ellipse cx="39" cy="14" rx="8" ry="6" stroke="currentColor" strokeWidth="1.5" />
        <line x1="32" y1="12" x2="46" y2="12" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      </svg>
    ),
    accent: "#ff1a3d",
  },
  {
    name: "ATV / Mini Moto",
    description: "Off-road adrenaline rush",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-14 h-14">
        <circle cx="18" cy="56" r="12" stroke="currentColor" strokeWidth="2" />
        <circle cx="62" cy="56" r="12" stroke="currentColor" strokeWidth="2" />
        <path d="M18 44 L28 24 L52 22 L62 44" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        <rect x="32" y="28" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <line x1="28" y1="24" x2="24" y2="16" stroke="currentColor" strokeWidth="2" />
        <line x1="52" y1="22" x2="56" y2="14" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    accent: "#00b4ff",
  },
  {
    name: "Shooting",
    description: "Precision rifle experience",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-14 h-14">
        <rect x="8" y="34" width="48" height="12" rx="3" stroke="currentColor" strokeWidth="2" />
        <rect x="56" y="36" width="16" height="8" rx="4" stroke="currentColor" strokeWidth="2" />
        <path d="M24 46 L24 62 L34 62 L34 46" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="66" cy="22" r="8" stroke="currentColor" strokeWidth="1.5" />
        <line x1="66" y1="14" x2="66" y2="30" stroke="currentColor" strokeWidth="1" />
        <line x1="58" y1="22" x2="74" y2="22" stroke="currentColor" strokeWidth="1" />
        <circle cx="66" cy="22" r="3" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      </svg>
    ),
    accent: "#ff1a3d",
  },
  {
    name: "Racing Simulator",
    description: "Virtual cockpit, real thrills",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-14 h-14">
        <rect x="10" y="14" width="48" height="32" rx="4" stroke="currentColor" strokeWidth="2" />
        <rect x="14" y="18" width="40" height="24" rx="2" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <path d="M22 50 L16 64 L52 64 L46 50" stroke="currentColor" strokeWidth="2" fill="none" />
        <line x1="16" y1="64" x2="52" y2="64" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="64" cy="50" r="10" stroke="currentColor" strokeWidth="2" />
        <circle cx="64" cy="50" r="3" fill="currentColor" opacity="0.3" />
        <line x1="64" y1="40" x2="64" y2="44" stroke="currentColor" strokeWidth="1.5" />
        <line x1="64" y1="56" x2="64" y2="60" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    accent: "#00b4ff",
  },
  {
    name: "Paintball",
    description: "Tactical combat arena",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-14 h-14">
        <rect x="6" y="36" width="42" height="10" rx="3" stroke="currentColor" strokeWidth="2" />
        <rect x="48" y="37" width="22" height="8" rx="4" stroke="currentColor" strokeWidth="2" />
        <rect x="18" y="26" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="25" cy="20" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 46 L16 60 L26 60 L26 46" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="60" cy="24" r="5" fill="currentColor" opacity="0.2" />
        <circle cx="54" cy="20" r="3" fill="currentColor" opacity="0.15" />
        <circle cx="66" cy="28" r="2.5" fill="currentColor" opacity="0.1" />
      </svg>
    ),
    accent: "#ff1a3d",
  },
];

export default function Activities() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Delay setup to ensure DOM is fully laid out after hydration
    const rafId = requestAnimationFrame(() => {
      if (!sectionRef.current) return;

      const ctx = gsap.context(() => {
        // Refresh ScrollTrigger positions after layout settles
        ScrollTrigger.refresh();

        // Animated separator line draws in
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 95%",
              toggleActions: "play none none none",
              invalidateOnRefresh: true,
            },
          }
        );

        // Title words
        const titleWords =
          sectionRef.current?.querySelectorAll(".act-title-word");
        if (titleWords?.length) {
          gsap.fromTo(
            titleWords,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.12,
              ease: "back.out(1.4)",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Subtitle
        const subtitle = sectionRef.current?.querySelector(".act-subtitle");
        if (subtitle) {
          gsap.fromTo(
            subtitle,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: 0.3,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Cards stagger in
        const cards = cardsRef.current?.querySelectorAll(".activity-card");
        if (cards?.length) {
          gsap.fromTo(
            cards,
            { y: 80, opacity: 0, scale: 0.9 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: cardsRef.current,
                start: "top 95%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Card accent lines
        const iconLines =
          cardsRef.current?.querySelectorAll(".card-accent-line");
        if (iconLines?.length) {
          gsap.fromTo(
            iconLines,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: cardsRef.current,
                start: "top 90%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Floating parallax shapes
        const floaters =
          sectionRef.current?.querySelectorAll(".act-floater");
        floaters?.forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 === 0 ? -60 : 60,
            x: i % 2 === 0 ? 20 : -20,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          });
        });
      }, sectionRef);

      // Store for cleanup
      (sectionRef as React.MutableRefObject<HTMLElement | null> & { _ctx?: gsap.Context })._ctx = ctx;
    });

    return () => {
      cancelAnimationFrame(rafId);
      const ref = sectionRef as React.MutableRefObject<HTMLElement | null> & { _ctx?: gsap.Context };
      ref._ctx?.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
      {/* Background floating elements */}
      <div className="act-floater absolute top-20 left-[10%] w-32 h-32 border border-neon-red/[0.06] rounded-full" />
      <div className="act-floater absolute top-40 right-[8%] w-20 h-20 border border-electric-blue/[0.08] rounded-lg rotate-45" />
      <div className="act-floater absolute bottom-32 left-[15%] w-16 h-16 border border-electric-blue/[0.05] rounded-full" />
      <div className="act-floater absolute bottom-20 right-[12%] w-24 h-24 border border-neon-red/[0.04] rounded-lg rotate-12" />

      {/* Subtle radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse,rgba(0,180,255,0.03)_0%,transparent_70%)]" />

      <div className="max-w-6xl mx-auto relative">
        {/* Animated top line */}
        <div
          ref={lineRef}
          className="w-24 h-[2px] bg-gradient-to-r from-neon-red to-electric-blue mx-auto mb-8 origin-center"
        />

        <h2 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 overflow-hidden">
          <span className="act-title-word inline-block mr-3 text-white">
            What&apos;s
          </span>
          <span className="act-title-word inline-block mr-3 text-white">
            On
          </span>
          <span className="act-title-word inline-block text-electric-blue">
            Track
          </span>
        </h2>
        <p className="act-subtitle text-center text-white/40 font-[family-name:var(--font-orbitron)] text-sm tracking-[0.2em] uppercase mb-20">
          Choose Your Thrill
        </p>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {activities.map((activity) => (
            <div
              key={activity.name}
              className="activity-card group relative bg-[#0a0a0a] border border-white/[0.06] rounded-2xl p-7 text-center cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:border-white/[0.12]"
            >
              {/* Top accent line */}
              <div
                className="card-accent-line absolute top-0 left-4 right-4 h-[2px] rounded-full origin-left"
                style={{ background: activity.accent }}
              />

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${activity.accent}15 0%, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div className="relative text-white/50 group-hover:text-white transition-all duration-500 flex justify-center mb-5 group-hover:scale-110">
                {activity.icon}
              </div>

              {/* Name */}
              <h3 className="font-[family-name:var(--font-orbitron)] text-[13px] font-bold text-white/90 group-hover:text-white tracking-wide mb-2 transition-colors duration-300">
                {activity.name}
              </h3>

              {/* Description */}
              <p className="text-[11px] text-white/30 group-hover:text-white/50 transition-colors duration-300 leading-relaxed">
                {activity.description}
              </p>

              {/* Bottom corner accent */}
              <div
                className="absolute bottom-3 right-3 w-2 h-2 rounded-full opacity-0 group-hover:opacity-60 transition-all duration-500"
                style={{ background: activity.accent }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
