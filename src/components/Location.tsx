"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MAPS_SHARE_URL = "https://share.google/h69hxbHnEPbt9Hck5";
const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Vaynian+Speedway+Go+Karting&t=&z=15&ie=UTF8&iwloc=&output=embed";

export default function Location() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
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
          sectionRef.current?.querySelectorAll(".loc-title-word");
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

        if (mapRef.current) {
          gsap.fromTo(
            mapRef.current,
            { y: 40, opacity: 0, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: mapRef.current,
                start: "top 95%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Info cards
        const infoCards =
          sectionRef.current?.querySelectorAll(".loc-info-card");
        if (infoCards?.length) {
          gsap.fromTo(
            infoCards,
            { x: -40, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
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
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,180,255,0.03)_0%,transparent_70%)]" />

      <div className="max-w-6xl mx-auto relative">
        <div
          ref={lineRef}
          className="w-24 h-[2px] bg-gradient-to-r from-electric-blue to-neon-red mx-auto mb-8 origin-center"
        />

        <h2 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 overflow-hidden">
          <span className="loc-title-word inline-block mr-3 text-white">
            Find
          </span>
          <span className="loc-title-word inline-block mr-3 text-white">
            The
          </span>
          <span className="loc-title-word inline-block text-electric-blue">
            Track
          </span>
        </h2>
        <p className="text-center text-white/40 font-[family-name:var(--font-orbitron)] text-sm tracking-[0.2em] uppercase mb-16">
          Come race with us
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Info panel */}
          <div className="flex flex-col gap-4">
            <div className="loc-info-card bg-[#0a0a0a] border border-white/[0.06] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-neon-red/10 flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ff1a3d"
                    strokeWidth="2"
                    className="w-4 h-4"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <h3 className="font-[family-name:var(--font-orbitron)] text-sm font-bold text-white/90">
                  Location
                </h3>
              </div>
              <p className="text-sm text-white/45 leading-relaxed">
                Vaynian Speedway
                <br />
                Go Karting Track
              </p>
            </div>

            <div className="loc-info-card bg-[#0a0a0a] border border-white/[0.06] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-electric-blue/10 flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#00b4ff"
                    strokeWidth="2"
                    className="w-4 h-4"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <h3 className="font-[family-name:var(--font-orbitron)] text-sm font-bold text-white/90">
                  Hours
                </h3>
              </div>
              <p className="text-sm text-white/45 leading-relaxed">
                Mon – Sun: 10:00 AM – 10:00 PM
                <br />
                <span className="text-electric-blue/60">Open all week</span>
              </p>
            </div>

            <a
              href={MAPS_SHARE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="loc-info-card group flex items-center justify-center gap-3 bg-neon-red/10 border border-neon-red/20 hover:border-neon-red/40 rounded-2xl p-5 transition-all duration-300 hover:bg-neon-red/15"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-5 h-5 text-neon-red"
              >
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
              <span className="font-[family-name:var(--font-orbitron)] text-sm font-bold text-neon-red">
                Get Directions
              </span>
            </a>
          </div>

          {/* Map */}
          <div
            ref={mapRef}
            className="lg:col-span-2 relative rounded-2xl overflow-hidden border border-white/[0.06] bg-[#0a0a0a] min-h-[350px]"
          >
            <iframe
              src={MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 350, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vaynian Speedway Location"
            />
            {/* Dark overlay corners for blending */}
            <div className="absolute inset-0 pointer-events-none rounded-2xl shadow-[inset_0_0_40px_rgba(5,5,5,0.5)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
