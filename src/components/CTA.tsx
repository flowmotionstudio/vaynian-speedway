"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = "919889595000";
const WHATSAPP_MESSAGE = "Hi! I'd like to book a session at Vaynian Speedway.";
const PHONE_NUMBER = "+919889595000";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (!sectionRef.current) return;

      const ctx = gsap.context(() => {
        ScrollTrigger.refresh();

        // Heading reveal
        const headingEls = sectionRef.current?.querySelectorAll(".cta-heading");
        if (headingEls?.length) {
          gsap.fromTo(
            headingEls,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Buttons stagger in
        const buttons = sectionRef.current?.querySelectorAll(".cta-btn");
        if (buttons?.length) {
          gsap.fromTo(
            buttons,
            { y: 30, opacity: 0, scale: 0.9 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.7,
              stagger: 0.15,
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

        // Divider line
        const divider = sectionRef.current?.querySelector(".cta-divider");
        if (divider) {
          gsap.fromTo(
            divider,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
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

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(255,26,61,0.06)_0%,transparent_60%)]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,180,255,0.04)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative">
        <h2 className="cta-heading font-[family-name:var(--font-orbitron)] text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-4">
          Ready to{" "}
          <span className="text-neon-red drop-shadow-[0_0_30px_rgba(255,26,61,0.3)]">
            Race?
          </span>
        </h2>
        <p className="cta-heading text-white/40 font-[family-name:var(--font-orbitron)] text-sm tracking-[0.15em] uppercase mb-6">
          Your lane is waiting
        </p>

        {/* Divider */}
        <div className="cta-divider w-20 h-[2px] bg-gradient-to-r from-neon-red to-electric-blue mx-auto mb-10 origin-center" />

        <p className="cta-heading text-white/50 text-base mb-10 max-w-md mx-auto">
          Book your session instantly via WhatsApp or give us a call
        </p>

        {/* Two booking options */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          {/* WhatsApp Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn group flex items-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white font-[family-name:var(--font-orbitron)] font-bold text-base sm:text-lg px-8 sm:px-10 py-4 sm:py-5 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(37,211,102,0.3)]"
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>

          {/* Call Button */}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="cta-btn group flex items-center gap-3 bg-neon-red hover:bg-neon-red-dim text-white font-[family-name:var(--font-orbitron)] font-bold text-base sm:text-lg px-8 sm:px-10 py-4 sm:py-5 rounded-xl transition-all duration-300 animate-pulse-glow hover:scale-105"
          >
            <PhoneIcon />
            <span>Call Now</span>
          </a>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
