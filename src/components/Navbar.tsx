"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050505]/80 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <Image
            src="/vaynian-logo.png"
            alt="Vaynian Speedway"
            width={50}
            height={50}
            className="object-contain"
            priority
          />
        </a>

        <a
          href="#booking"
          className="bg-neon-red hover:bg-neon-red-dim text-white font-[family-name:var(--font-orbitron)] text-sm font-semibold px-5 py-2.5 rounded transition-all duration-200 hover:shadow-[0_0_20px_rgba(255,26,61,0.4)]"
        >
          Book Now
        </a>
      </div>
    </nav>
  );
}
