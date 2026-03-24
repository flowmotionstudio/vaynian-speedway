"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Arjun Mehta",
    rating: 5,
    text: "Absolutely loved it! The track is well-maintained and the karts have real power. Did the 30-min session and it flew by. Staff was super professional with the safety briefing too.",
    date: "2 weeks ago",
    initials: "AM",
    color: "#ff1a3d",
  },
  {
    name: "Priya Sharma",
    rating: 5,
    text: "Took my kids for the ATV ride and they had a blast. The helmets and gear were clean and well-fitted. Really impressed by how seriously they take safety here. Will be back!",
    date: "1 month ago",
    initials: "PS",
    color: "#00b4ff",
  },
  {
    name: "Vikram Singh",
    rating: 4,
    text: "Great go-karting experience. The 16-min package is the sweet spot — enough time to really push the kart. Track corners are challenging. Only wish they had a night session with lights.",
    date: "3 weeks ago",
    initials: "VS",
    color: "#ff1a3d",
  },
  {
    name: "Ananya Patel",
    rating: 5,
    text: "Birthday party here was incredible! Booked go-karting + paintball for our group of 12. Everyone from age 15 to 40 had an amazing time. The racing simulator is surprisingly realistic.",
    date: "1 week ago",
    initials: "AP",
    color: "#00b4ff",
  },
  {
    name: "Rahul Desai",
    rating: 5,
    text: "Best go-karting spot in the area, hands down. The karts are fast, track layout is fun with proper chicanes. Shooting range was a nice bonus activity. Prices are very fair for what you get.",
    date: "2 months ago",
    initials: "RD",
    color: "#ff1a3d",
  },
  {
    name: "Sneha Iyer",
    rating: 4,
    text: "Came with my college friends and we had an absolute riot at paintball. Go-karting was the highlight though — felt like real racing. The staff even explained racing lines to us!",
    date: "3 weeks ago",
    initials: "SI",
    color: "#00b4ff",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`w-4 h-4 ${i < count ? "text-yellow-400" : "text-white/10"}`}
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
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
          sectionRef.current?.querySelectorAll(".review-title-word");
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

        const cards = gridRef.current?.querySelectorAll(".review-card");
        if (cards?.length) {
          gsap.fromTo(
            cards,
            { y: 50, opacity: 0, scale: 0.95 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top 95%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Avatars pop in
        const avatars = gridRef.current?.querySelectorAll(".review-avatar");
        if (avatars?.length) {
          gsap.fromTo(
            avatars,
            { scale: 0, rotation: -15 },
            {
              scale: 1,
              rotation: 0,
              duration: 0.4,
              stagger: 0.08,
              ease: "back.out(2.5)",
              scrollTrigger: {
                trigger: gridRef.current,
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
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,26,61,0.025)_0%,transparent_70%)]" />

      <div className="max-w-6xl mx-auto relative">
        <div
          ref={lineRef}
          className="w-24 h-[2px] bg-gradient-to-r from-neon-red to-electric-blue mx-auto mb-8 origin-center"
        />

        <h2 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 overflow-hidden">
          <span className="review-title-word inline-block mr-3 text-white">
            What
          </span>
          <span className="review-title-word inline-block mr-3 text-white">
            Racers
          </span>
          <span className="review-title-word inline-block text-neon-red">
            Say
          </span>
        </h2>
        <p className="text-center text-white/40 font-[family-name:var(--font-orbitron)] text-sm tracking-[0.2em] uppercase mb-16">
          Real experiences from the track
        </p>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reviews.map((review) => (
            <div
              key={review.name}
              className="review-card group relative bg-[#0a0a0a] border border-white/[0.06] rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.1]"
            >
              {/* Header: avatar + name + date */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="review-avatar w-10 h-10 rounded-full flex items-center justify-center font-[family-name:var(--font-orbitron)] text-xs font-bold text-white/90"
                  style={{ background: `${review.color}25`, border: `1px solid ${review.color}30` }}
                >
                  {review.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-[family-name:var(--font-orbitron)] text-sm font-semibold text-white/90 truncate">
                    {review.name}
                  </h4>
                  <p className="text-[11px] text-white/30">{review.date}</p>
                </div>
              </div>

              {/* Stars */}
              <div className="mb-3">
                <Stars count={review.rating} />
              </div>

              {/* Review text */}
              <p className="text-[13px] text-white/45 leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Google icon */}
              <div className="absolute top-5 right-5">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-white/15">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
