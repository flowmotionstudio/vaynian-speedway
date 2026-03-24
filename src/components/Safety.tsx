"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const safetyItems = [
  {
    title: "Certified Helmets",
    description:
      "ISI-certified helmets provided to every rider. Full-face and half-face options for adults and children.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10">
        <path
          d="M12 36C12 22 22 12 32 12C42 12 52 22 52 36"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M8 38H56"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 38V42C12 44 14 46 16 46H48C50 46 52 44 52 42V38"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M20 38V32C20 28 24 24 32 24C40 24 44 28 44 32V38"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.4"
        />
        <rect
          x="26"
          y="46"
          width="12"
          height="4"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
    accent: "#ff1a3d",
  },
  {
    title: "Staff Supervision",
    description:
      "Trained marshals on every corner of the track. Emergency response team on standby at all times.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10">
        <circle cx="32" cy="18" r="8" stroke="currentColor" strokeWidth="2" />
        <path
          d="M16 52V44C16 38 22 34 32 34C42 34 48 38 48 44V52"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M26 18L32 12L38 18"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.5"
        />
        <circle cx="48" cy="20" r="3" fill="currentColor" opacity="0.3" />
        <circle cx="16" cy="20" r="3" fill="currentColor" opacity="0.3" />
        <rect
          x="28"
          y="40"
          width="8"
          height="2"
          rx="1"
          fill="currentColor"
          opacity="0.4"
        />
      </svg>
    ),
    accent: "#00b4ff",
  },
  {
    title: "Safety Briefing",
    description:
      "Mandatory pre-ride briefing covering track rules, flag signals, braking zones, and emergency procedures.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10">
        <rect
          x="14"
          y="8"
          width="36"
          height="48"
          rx="3"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="22"
          y1="20"
          x2="42"
          y2="20"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <line
          x1="22"
          y1="28"
          x2="38"
          y2="28"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <line
          x1="22"
          y1="36"
          x2="42"
          y2="36"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.4"
        />
        <path
          d="M22 44L28 50L42 38"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    accent: "#ff1a3d",
  },
  {
    title: "Track Barriers",
    description:
      "Professional-grade tire barriers and impact-absorbing walls around the entire circuit for maximum protection.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10">
        <rect
          x="8"
          y="24"
          width="48"
          height="20"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="20"
          y1="24"
          x2="20"
          y2="44"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.5"
        />
        <line
          x1="32"
          y1="24"
          x2="32"
          y2="44"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.5"
        />
        <line
          x1="44"
          y1="24"
          x2="44"
          y2="44"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.5"
        />
        <circle cx="14" cy="34" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="26" cy="34" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="38" cy="34" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="34" r="6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    accent: "#00b4ff",
  },
];

export default function Safety() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (!sectionRef.current) return;

      const ctx = gsap.context(() => {
        ScrollTrigger.refresh();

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

        const titleWords =
          sectionRef.current?.querySelectorAll(".safety-title-word");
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

        const subtitle = sectionRef.current?.querySelector(".safety-subtitle");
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

        const cards = cardsRef.current?.querySelectorAll(".safety-card");
        if (cards?.length) {
          gsap.fromTo(
            cards,
            { y: 60, opacity: 0, scale: 0.92 },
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

        // Checkmark icons draw in
        const icons = cardsRef.current?.querySelectorAll(".safety-icon-wrap");
        if (icons?.length) {
          gsap.fromTo(
            icons,
            { scale: 0, rotation: -20 },
            {
              scale: 1,
              rotation: 0,
              duration: 0.5,
              stagger: 0.1,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: cardsRef.current,
                start: "top 90%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }
      }, sectionRef);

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
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,180,255,0.03)_0%,transparent_70%)] -translate-y-1/2" />

      <div className="max-w-6xl mx-auto relative">
        <div
          ref={lineRef}
          className="w-24 h-[2px] bg-gradient-to-r from-electric-blue to-neon-red mx-auto mb-8 origin-center"
        />

        <h2 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 overflow-hidden">
          <span className="safety-title-word inline-block mr-3 text-white">
            Your
          </span>
          <span className="safety-title-word inline-block mr-3 text-electric-blue">
            Safety
          </span>
          <span className="safety-title-word inline-block text-white">
            First
          </span>
        </h2>
        <p className="safety-subtitle text-center text-white/40 font-[family-name:var(--font-orbitron)] text-sm tracking-[0.2em] uppercase mb-16">
          Race hard. Stay safe.
        </p>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {safetyItems.map((item) => (
            <div
              key={item.title}
              className="safety-card group relative bg-[#0a0a0a] border border-white/[0.06] rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.1]"
            >
              {/* Top accent */}
              <div
                className="absolute top-0 left-6 right-6 h-[2px] rounded-full opacity-40 group-hover:opacity-80 transition-opacity duration-500"
                style={{ background: item.accent }}
              />

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${item.accent}10 0%, transparent 70%)`,
                }}
              />

              <div
                className="safety-icon-wrap relative w-14 h-14 rounded-xl flex items-center justify-center mb-5 border border-white/[0.06] group-hover:border-white/[0.1] transition-all duration-300"
                style={{
                  background: `${item.accent}08`,
                }}
              >
                <div className="text-white/60 group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
              </div>

              <h3 className="font-[family-name:var(--font-orbitron)] text-sm font-bold text-white/90 group-hover:text-white mb-3 transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-[13px] text-white/35 group-hover:text-white/50 leading-relaxed transition-colors duration-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
