"use client";

import { useEffect, useRef, useState } from "react";

export default function Speedometer() {
  const needleRef = useRef<SVGLineElement>(null);
  const speedRef = useRef<SVGTextElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setVisible(true), 1500);

    const needle = needleRef.current;
    const speedText = speedRef.current;
    if (!needle || !speedText) return;

    // SVG rotate() uses 12 o'clock as 0°, clockwise positive.
    // Ticks use cos/sin from 3 o'clock (offset by -90°).
    // Tick range: cos/sin -120° to 120° → SVG rotate: -30° to 210°
    const minAngle = -30; // 0 km/h → 11 o'clock position
    const maxAngle = 210; // 280 km/h → 7 o'clock position

    let ticking = false;

    const update = () => {
      const scrollH = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollH > 0 ? window.scrollY / scrollH : 0;
      const clamped = Math.min(1, Math.max(0, progress));
      const angle = minAngle + (maxAngle - minAngle) * clamped;
      const speed = Math.round(280 * clamped);

      needle.setAttribute("transform", `rotate(${angle}, 60, 60)`);
      speedText.textContent = String(speed);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      clearTimeout(showTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Tick marks — using cos/sin from 3 o'clock reference
  // Range: -120° to 120° (240° sweep)
  const ticks = [];
  for (let i = 0; i <= 28; i++) {
    const angle = -120 + (240 / 28) * i;
    const isMajor = i % 4 === 0;
    const rad = (angle * Math.PI) / 180;
    const r1 = isMajor ? 42 : 46;
    const r2 = 50;
    ticks.push(
      <line
        key={i}
        x1={60 + r1 * Math.cos(rad)}
        y1={60 + r1 * Math.sin(rad)}
        x2={60 + r2 * Math.cos(rad)}
        y2={60 + r2 * Math.sin(rad)}
        stroke={i > 22 ? "#ff1a3d" : "rgba(255,255,255,0.25)"}
        strokeWidth={isMajor ? 2 : 0.8}
        strokeLinecap="round"
      />
    );
  }

  // Red zone arc (last ~20% of gauge, i=22 to i=28)
  // In cos/sin: angle 68.6° to 120° → SVG rotate: 158.6° to 210°
  const redStart = -120 + (240 / 28) * 22; // ≈ 68.6°
  const redEnd = 120;
  const redStartRad = (redStart * Math.PI) / 180;
  const redEndRad = (redEnd * Math.PI) / 180;
  const arcR = 48;

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 hidden lg:block transition-all duration-700 ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-75"
      }`}
    >
      <div className="w-[120px] h-[120px] relative">
        {/* Glass background */}
        <div className="absolute inset-0 rounded-full bg-[#0a0a0a]/80 backdrop-blur-md border border-white/[0.06] shadow-[0_0_30px_rgba(0,0,0,0.5)]" />

        <svg viewBox="0 0 120 120" className="relative z-10 w-full h-full">
          {/* Outer ring */}
          <circle
            cx="60"
            cy="60"
            r="55"
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1"
          />

          {/* Red zone arc */}
          <path
            d={`M ${60 + arcR * Math.cos(redStartRad)} ${60 + arcR * Math.sin(redStartRad)} A ${arcR} ${arcR} 0 0 1 ${60 + arcR * Math.cos(redEndRad)} ${60 + arcR * Math.sin(redEndRad)}`}
            fill="none"
            stroke="rgba(255,26,61,0.15)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Tick marks */}
          {ticks}

          {/* Needle — starts at -30° (aligned with first tick) */}
          <line
            ref={needleRef}
            x1="60"
            y1="60"
            x2="60"
            y2="16"
            stroke="#ff1a3d"
            strokeWidth="2"
            strokeLinecap="round"
            transform="rotate(-30, 60, 60)"
          />

          {/* Center cap */}
          <circle cx="60" cy="60" r="5" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
          <circle cx="60" cy="60" r="2" fill="#ff1a3d" />

          {/* Speed text */}
          <text
            ref={speedRef}
            x="60"
            y="82"
            textAnchor="middle"
            fontFamily="Orbitron, sans-serif"
            fontSize="14"
            fontWeight="700"
            fill="white"
          >
            0
          </text>
          <text
            x="60"
            y="93"
            textAnchor="middle"
            fontFamily="Orbitron, sans-serif"
            fontSize="6"
            fill="rgba(255,255,255,0.3)"
            letterSpacing="1.5"
          >
            KM/H
          </text>
        </svg>
      </div>
    </div>
  );
}
