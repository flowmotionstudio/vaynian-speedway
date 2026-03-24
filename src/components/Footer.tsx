export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-[family-name:var(--font-orbitron)] text-sm text-white/30">
          <span className="text-neon-red/60">VAY</span>NIAN SPEEDWAY
        </p>
        <p className="text-xs text-white/20">
          &copy; {new Date().getFullYear()} Vaynian Speedway. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
