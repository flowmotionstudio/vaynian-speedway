"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PriceItem {
  label: string;
  price: string;
}

interface PricingCategory {
  name: string;
  accent: "red" | "blue";
  items: PriceItem[];
  popular?: boolean;
}

const categories: PricingCategory[] = [
  {
    name: "Go Karting",
    accent: "red",
    popular: true,
    items: [
      { label: "8 min", price: "₹700" },
      { label: "16 min", price: "₹1,200" },
      { label: "30 min", price: "₹2,200" },
    ],
  },
  {
    name: "ATV / Mini Motorcycle",
    accent: "blue",
    items: [{ label: "2 Laps", price: "₹500" }],
  },
  {
    name: "Shooting",
    accent: "red",
    items: [{ label: "Rifle & Shots", price: "₹250" }],
  },
  {
    name: "Racing Simulator",
    accent: "blue",
    items: [{ label: "10 min", price: "₹150" }],
  },
  {
    name: "Paintball",
    accent: "red",
    items: [
      { label: "50 Balls", price: "₹600" },
      { label: "100 Balls", price: "₹1,000" },
    ],
  },
];

function accentConfig(accent: "red" | "blue") {
  if (accent === "red") {
    return {
      color: "#ff1a3d",
      border: "border-neon-red/10 hover:border-neon-red/30",
      heading: "text-neon-red",
      priceBg: "bg-neon-red/10",
      priceText: "text-neon-red",
      glowBg: "rgba(255,26,61,0.06)",
      dotColor: "bg-neon-red",
    };
  }
  return {
    color: "#00b4ff",
    border: "border-electric-blue/10 hover:border-electric-blue/30",
    heading: "text-electric-blue",
    priceBg: "bg-electric-blue/10",
    priceText: "text-electric-blue",
    glowBg: "rgba(0,180,255,0.06)",
    dotColor: "bg-electric-blue",
  };
}

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (!sectionRef.current) return;

      const ctx = gsap.context(() => {
        ScrollTrigger.refresh();

        // Separator line draws in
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

        // Title words animate
        const titleWords =
          sectionRef.current?.querySelectorAll(".price-title-word");
        if (titleWords?.length) {
          gsap.fromTo(
            titleWords,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: "back.out(1.2)",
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
        const subtitle = sectionRef.current?.querySelector(".price-subtitle");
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

        // Cards slide in from alternating directions
        const cards = gridRef.current?.querySelectorAll(".pricing-card");
        if (cards?.length) {
          cards.forEach((card, i) => {
            const fromLeft = i % 2 === 0;
            gsap.fromTo(
              card,
              { x: fromLeft ? -60 : 60, y: 30, opacity: 0, scale: 0.92 },
              {
                x: 0,
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.8,
                delay: i * 0.1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: gridRef.current,
                  start: "top 95%",
                  toggleActions: "play none none none",
                  invalidateOnRefresh: true,
                },
              }
            );
          });
        }

        // Price tags pop in after cards
        const priceTags = gridRef.current?.querySelectorAll(".price-tag");
        if (priceTags?.length) {
          gsap.fromTo(
            priceTags,
            { scale: 0.5, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              stagger: 0.06,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top 90%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Animated border glow on popular card
        const popularCard = gridRef.current?.querySelector(".pricing-popular");
        if (popularCard) {
          const glowEl = popularCard.querySelector(".popular-glow");
          if (glowEl) {
            gsap.fromTo(
              glowEl,
              { opacity: 0.3 },
              {
                opacity: 0.8,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
              }
            );
          }
        }

        // Floating background elements parallax
        const floaters =
          sectionRef.current?.querySelectorAll(".price-floater");
        floaters?.forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 === 0 ? -50 : 50,
            rotation: i % 2 === 0 ? 15 : -15,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 2,
            },
          });
        });

        // Horizontal rule animations inside cards
        const cardRules = gridRef.current?.querySelectorAll(".card-divider");
        if (cardRules?.length) {
          gsap.fromTo(
            cardRules,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top 92%",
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
    <section
      ref={sectionRef}
      id="pricing"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Floating background shapes */}
      <div className="price-floater absolute top-16 right-[5%] w-40 h-40 border border-neon-red/[0.04] rounded-full" />
      <div className="price-floater absolute top-1/3 left-[3%] w-24 h-24 border border-electric-blue/[0.06] rounded-lg rotate-12" />
      <div className="price-floater absolute bottom-24 right-[10%] w-16 h-16 border border-electric-blue/[0.05] rounded-full" />
      <div className="price-floater absolute bottom-1/3 left-[8%] w-32 h-32 border border-neon-red/[0.03] rounded-lg -rotate-12" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse,rgba(255,26,61,0.025)_0%,transparent_70%)]" />

      <div className="max-w-6xl mx-auto relative">
        {/* Animated top line */}
        <div
          ref={lineRef}
          className="w-24 h-[2px] bg-gradient-to-r from-electric-blue to-neon-red mx-auto mb-8 origin-center"
        />

        <h2 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 overflow-hidden">
          <span className="price-title-word inline-block text-neon-red">
            Pricing
          </span>
        </h2>
        <p className="price-subtitle text-center text-white/40 font-[family-name:var(--font-orbitron)] text-sm tracking-[0.2em] uppercase mb-20">
          Pick Your Package
        </p>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((cat) => {
            const cfg = accentConfig(cat.accent);
            return (
              <div
                key={cat.name}
                className={`pricing-card ${cat.popular ? "pricing-popular" : ""} group relative bg-[#0a0a0a] border ${cfg.border} rounded-2xl p-7 transition-all duration-500 hover:-translate-y-2`}
              >
                {/* Popular badge glow */}
                {cat.popular && (
                  <>
                    <div
                      className="popular-glow absolute inset-0 rounded-2xl pointer-events-none"
                      style={{
                        boxShadow: `inset 0 0 30px ${cfg.glowBg}, 0 0 40px ${cfg.glowBg}`,
                      }}
                    />
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                      <span
                        className="font-[family-name:var(--font-orbitron)] text-[10px] font-bold tracking-wider uppercase px-4 py-1 rounded-full"
                        style={{
                          background: cfg.color,
                          color: "#fff",
                        }}
                      >
                        Most Popular
                      </span>
                    </div>
                  </>
                )}

                {/* Card header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${cfg.dotColor}`}
                  />
                  <h3
                    className={`font-[family-name:var(--font-orbitron)] text-lg font-bold ${cfg.heading}`}
                  >
                    {cat.name}
                  </h3>
                </div>

                {/* Divider */}
                <div
                  className="card-divider h-px mb-5 origin-left"
                  style={{
                    background: `linear-gradient(to right, ${cfg.color}40, transparent)`,
                  }}
                />

                {/* Price items */}
                <div className="space-y-4">
                  {cat.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between group/item"
                    >
                      <span className="text-white/50 text-sm group-hover/item:text-white/70 transition-colors duration-300">
                        {item.label}
                      </span>
                      <span
                        className={`price-tag ${cfg.priceBg} ${cfg.priceText} font-[family-name:var(--font-orbitron)] font-bold text-sm px-4 py-1.5 rounded-lg border border-white/[0.04] group-hover/item:border-white/[0.08] transition-all duration-300`}
                      >
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom corner decoration */}
                <div
                  className="absolute bottom-4 right-4 w-6 h-6 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, transparent 50%, ${cfg.color} 50%)`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
