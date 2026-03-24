"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── Web Audio Engine Sound ──
function playEngineSound() {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();

  // Low rumble oscillator
  const osc1 = ctx.createOscillator();
  osc1.type = "sawtooth";
  osc1.frequency.setValueAtTime(55, ctx.currentTime);
  osc1.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.8);
  osc1.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 2);

  // Higher harmonic
  const osc2 = ctx.createOscillator();
  osc2.type = "square";
  osc2.frequency.setValueAtTime(110, ctx.currentTime);
  osc2.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.8);
  osc2.frequency.exponentialRampToValueAtTime(160, ctx.currentTime + 2);

  // Distortion for engine texture
  const distortion = ctx.createWaveShaper();
  const curve = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    const x = (i * 2) / 256 - 1;
    curve[i] = ((3 + 20) * x * (Math.PI / 180)) / (Math.PI + 20 * Math.abs(x));
  }
  distortion.curve = curve;

  // Gain envelope
  const gain1 = ctx.createGain();
  gain1.gain.setValueAtTime(0, ctx.currentTime);
  gain1.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.1);
  gain1.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 0.5);
  gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 2.5);

  const gain2 = ctx.createGain();
  gain2.gain.setValueAtTime(0, ctx.currentTime);
  gain2.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.2);
  gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 2.5);

  // Low-pass filter
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(300, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.5);
  filter.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 2);
  filter.Q.value = 2;

  osc1.connect(distortion).connect(filter).connect(gain1).connect(ctx.destination);
  osc2.connect(gain2).connect(ctx.destination);

  osc1.start(ctx.currentTime);
  osc2.start(ctx.currentTime);
  osc1.stop(ctx.currentTime + 3);
  osc2.stop(ctx.currentTime + 3);

  setTimeout(() => ctx.close(), 4000);
}

// ── Go-Kart SVG ──
function GoKartSVG() {
  return (
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M80 110 L120 70 L300 65 L340 85 L350 110 L80 110Z" fill="#1a1a1a" stroke="#ff1a3d" strokeWidth="1.5" />
      <path d="M80 110 L50 105 L60 95 L120 70" fill="#111" stroke="#ff1a3d" strokeWidth="1" />
      <rect x="320" y="50" width="30" height="5" rx="2" fill="#ff1a3d" />
      <rect x="330" y="55" width="4" height="15" rx="1" fill="#333" />
      <path d="M45 108 L80 112 L80 106 L50 104Z" fill="#ff1a3d" />
      <path d="M200 70 L195 45 L210 40 L230 42 L235 70" fill="#222" stroke="#333" strokeWidth="1" />
      <ellipse cx="215" cy="35" rx="18" ry="14" fill="#0d0d0d" stroke="#00b4ff" strokeWidth="1.5" />
      <path d="M200 32 L230 32 L228 38 L202 38Z" fill="#00b4ff" opacity="0.4" />
      <circle cx="170" cy="75" r="8" fill="none" stroke="#555" strokeWidth="2" />
      <line x1="170" y1="83" x2="170" y2="90" stroke="#555" strokeWidth="2" />
      <rect x="270" y="75" width="40" height="25" rx="3" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
      <ellipse cx="355" cy="100" rx="12" ry="6" fill="#ff1a3d" opacity="0.15" />
      <text x="180" y="100" fontFamily="Orbitron, sans-serif" fontSize="20" fontWeight="bold" fill="#ff1a3d" opacity="0.8">07</text>
      <line x1="95" y1="115" x2="95" y2="125" stroke="#444" strokeWidth="3" />
      <line x1="310" y1="115" x2="310" y2="125" stroke="#444" strokeWidth="3" />
      <g className="go-kart-wheel-front">
        <circle cx="95" cy="132" r="20" fill="#111" stroke="#444" strokeWidth="3" />
        <circle cx="95" cy="132" r="12" fill="none" stroke="#333" strokeWidth="1" />
        <circle cx="95" cy="132" r="4" fill="#555" />
        <line x1="95" y1="114" x2="95" y2="150" stroke="#333" strokeWidth="1" />
        <line x1="77" y1="132" x2="113" y2="132" stroke="#333" strokeWidth="1" />
      </g>
      <g className="go-kart-wheel-rear">
        <circle cx="310" cy="132" r="22" fill="#111" stroke="#444" strokeWidth="3" />
        <circle cx="310" cy="132" r="14" fill="none" stroke="#333" strokeWidth="1" />
        <circle cx="310" cy="132" r="5" fill="#555" />
        <line x1="310" y1="112" x2="310" y2="152" stroke="#333" strokeWidth="1" />
        <line x1="290" y1="132" x2="330" y2="132" stroke="#333" strokeWidth="1" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const kartRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const lightTrailRef = useRef<HTMLDivElement>(null);
  const [engineStarted, setEngineStarted] = useState(false);

  const handleStartEngine = useCallback(() => {
    if (engineStarted) return;
    setEngineStarted(true);
    playEngineSound();

    // Screen shake
    if (sectionRef.current) {
      gsap.to(sectionRef.current, {
        x: "random(-3, 3)",
        y: "random(-2, 2)",
        duration: 0.05,
        repeat: 20,
        yoyo: true,
        ease: "none",
        onComplete: () => {
          gsap.set(sectionRef.current, { x: 0, y: 0 });
        },
      });
    }

    // Glow burst
    const burst = document.querySelector(".engine-burst");
    if (burst) {
      gsap.fromTo(
        burst,
        { scale: 0.5, opacity: 0 },
        {
          scale: 3,
          opacity: 0.6,
          duration: 0.6,
          ease: "power2.out",
          onComplete: () => {
            gsap.to(burst, { opacity: 0, duration: 1 });
          },
        }
      );
    }

    // Speed lines intensify
    document.querySelectorAll(".hero-speed-line").forEach((line) => {
      gsap.to(line, {
        opacity: 0.6,
        duration: 0.3,
        yoyo: true,
        repeat: 3,
      });
    });

    // Smooth scroll to activities
    setTimeout(() => {
      document.getElementById("activities")?.scrollIntoView({ behavior: "smooth" });
    }, 2000);
  }, [engineStarted]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title entrance
      gsap.from(titleRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });
      gsap.from(subtitleRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      });
      gsap.from(ctaRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: "power3.out",
      });

      // Go-kart scroll: right → left
      gsap.fromTo(
        kartRef.current,
        { x: "60vw", rotation: 0 },
        {
          x: "-60vw",
          rotation: -3,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      // Wheel spin
      gsap.to(".go-kart-wheel-front, .go-kart-wheel-rear", {
        rotation: 720,
        transformOrigin: "center center",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Moving light trail parallax
      if (lightTrailRef.current) {
        gsap.to(lightTrailRef.current, {
          x: "-30%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 2,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" />
        {/* Radial glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,26,61,0.08)_0%,transparent_70%)]" />
        <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(0,180,255,0.06)_0%,transparent_70%)]" />

        {/* Neon track lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" viewBox="0 0 1920 1080" preserveAspectRatio="none">
          <path
            d="M-100 600 Q 300 400, 600 550 T 1200 450 T 1800 500 T 2200 600"
            stroke="#ff1a3d"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M-100 620 Q 300 420, 600 570 T 1200 470 T 1800 520 T 2200 620"
            stroke="#00b4ff"
            strokeWidth="2"
            fill="none"
            opacity="0.6"
          />
        </svg>

        {/* Speed lines */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="hero-speed-line absolute h-[1px] bg-gradient-to-r from-transparent via-neon-red/20 to-transparent"
              style={{
                top: `${12 + i * 10}%`,
                width: `${150 + i * 30}px`,
                animation: `speed-line ${2.5 + i * 0.5}s linear infinite`,
                animationDelay: `${i * 0.4}s`,
              }}
            />
          ))}
        </div>

        {/* Moving light blobs */}
        <div ref={lightTrailRef} className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[20%] left-[10%] w-[200px] h-[200px] bg-[radial-gradient(circle,rgba(255,26,61,0.05)_0%,transparent_70%)] animate-[float_6s_ease-in-out_infinite]" />
          <div className="absolute top-[60%] left-[50%] w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(0,180,255,0.04)_0%,transparent_70%)] animate-[float_8s_ease-in-out_infinite_1s]" />
          <div className="absolute top-[40%] left-[75%] w-[150px] h-[150px] bg-[radial-gradient(circle,rgba(255,26,61,0.03)_0%,transparent_70%)] animate-[float_7s_ease-in-out_infinite_2s]" />
        </div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Engine start glow burst */}
      <div className="engine-burst absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full bg-[radial-gradient(circle,rgba(255,26,61,0.6)_0%,transparent_70%)] opacity-0 pointer-events-none z-20" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1
          ref={titleRef}
          className="font-[family-name:var(--font-orbitron)] text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight mb-6"
        >
          <span className="block text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            VAYNIAN
          </span>
          <span className="block text-neon-red drop-shadow-[0_0_40px_rgba(255,26,61,0.3)]">
            SPEEDWAY
          </span>
        </h1>
        <p
          ref={subtitleRef}
          className="font-[family-name:var(--font-orbitron)] text-lg sm:text-xl md:text-2xl text-white/60 tracking-[0.2em] uppercase mb-10"
        >
          Feel the Speed. Own the Track.
        </p>
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Start Engine button */}
          <button
            onClick={handleStartEngine}
            disabled={engineStarted}
            className={`group relative font-[family-name:var(--font-orbitron)] font-bold text-lg px-10 py-4 rounded-xl transition-all duration-300 border-2 ${
              engineStarted
                ? "border-green-500/40 text-green-400 bg-green-500/10 cursor-default"
                : "border-neon-red/60 text-white bg-transparent hover:bg-neon-red/10 hover:border-neon-red hover:shadow-[0_0_30px_rgba(255,26,61,0.3)] cursor-pointer"
            }`}
          >
            <span className="flex items-center gap-3">
              {engineStarted ? (
                <>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  Engine Running
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4l3 3" />
                  </svg>
                  Start Engine
                </>
              )}
            </span>
            {!engineStarted && (
              <span className="absolute inset-0 rounded-xl border-2 border-neon-red/20 animate-ping opacity-30 pointer-events-none" />
            )}
          </button>

          {/* Book Now */}
          <a
            href="#booking"
            className="inline-block bg-neon-red hover:bg-neon-red-dim text-white font-[family-name:var(--font-orbitron)] font-bold text-lg px-10 py-4 rounded-xl transition-all duration-300 animate-pulse-glow hover:scale-105"
          >
            Book Now
          </a>
        </div>
      </div>

      {/* Go-Kart element */}
      <div
        ref={kartRef}
        className="absolute bottom-[15%] w-[280px] sm:w-[350px] md:w-[420px] opacity-60"
      >
        <GoKartSVG />
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
    </section>
  );
}
