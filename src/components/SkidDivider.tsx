"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SkidDivider() {
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (!dividerRef.current) return;

      const ctx = gsap.context(() => {
        // Skid marks draw in from left
        const marks = dividerRef.current?.querySelectorAll(".skid-mark");
        if (marks?.length) {
          gsap.fromTo(
            marks,
            { scaleX: 0, opacity: 0 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: "power2.out",
              scrollTrigger: {
                trigger: dividerRef.current,
                start: "top 95%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Smoke puff
        const smoke = dividerRef.current?.querySelector(".skid-smoke");
        if (smoke) {
          gsap.fromTo(
            smoke,
            { scale: 0.5, opacity: 0 },
            {
              scale: 1.5,
              opacity: 0.3,
              duration: 1.2,
              ease: "power1.out",
              scrollTrigger: {
                trigger: dividerRef.current,
                start: "top 95%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
              onComplete: () => {
                gsap.to(smoke, { opacity: 0, duration: 0.8 });
              },
            }
          );
        }
      }, dividerRef);

      (dividerRef as React.MutableRefObject<HTMLDivElement | null> & { _ctx?: gsap.Context })._ctx = ctx;
    });

    return () => {
      cancelAnimationFrame(rafId);
      const ref = dividerRef as React.MutableRefObject<HTMLDivElement | null> & { _ctx?: gsap.Context };
      ref._ctx?.revert();
    };
  }, []);

  return (
    <div ref={dividerRef} className="relative py-8 overflow-hidden">
      <div className="max-w-4xl mx-auto relative">
        {/* Skid marks */}
        <div
          className="skid-mark h-[3px] rounded-full origin-left mb-1 mx-8"
          style={{
            background:
              "linear-gradient(90deg, rgba(60,60,60,0.8) 0%, rgba(40,40,40,0.6) 60%, rgba(40,40,40,0.2) 85%, transparent 100%)",
          }}
        />
        <div
          className="skid-mark h-[2px] rounded-full origin-left mx-12"
          style={{
            background:
              "linear-gradient(90deg, rgba(50,50,50,0.6) 0%, rgba(35,35,35,0.4) 50%, transparent 90%)",
          }}
        />
        {/* Smoke */}
        <div className="skid-smoke absolute right-8 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[radial-gradient(circle,rgba(100,100,100,0.15)_0%,transparent_70%)] opacity-0" />
      </div>
    </div>
  );
}
