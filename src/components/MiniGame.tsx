"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── Game Config ──
const CANVAS_W = 360;
const CANVAS_H = 600;
const LANE_COUNT = 3;
const KART_W = 40;
const KART_H = 60;
const OBSTACLE_W = 38;
const OBSTACLE_H = 55;
const BOOST_R = 12;
const INITIAL_SPEED = 3;
const SPEED_INCREMENT = 0.3;
const SPEED_INTERVAL = 4000;
const OBSTACLE_SPAWN_INTERVAL = 900;
const BOOST_SPAWN_INTERVAL = 3500;
const LANE_WIDTH = CANVAS_W / LANE_COUNT;

interface Obstacle {
  x: number;
  y: number;
  lane: number;
  type: "kart" | "barrier";
}

interface Boost {
  x: number;
  y: number;
  lane: number;
  collected: boolean;
}

interface GameState {
  playerLane: number;
  playerX: number;
  score: number;
  speed: number;
  obstacles: Obstacle[];
  boosts: Boost[];
  trackOffset: number;
  alive: boolean;
  boostCount: number;
}

function laneCenter(lane: number) {
  return lane * LANE_WIDTH + LANE_WIDTH / 2;
}

// ── Draw helpers ──
function drawTrack(ctx: CanvasRenderingContext2D, offset: number) {
  // Background
  ctx.fillStyle = "#0a0a0a";
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Track surface
  ctx.fillStyle = "#111";
  ctx.fillRect(10, 0, CANVAS_W - 20, CANVAS_H);

  // Neon borders
  ctx.strokeStyle = "#ff1a3d";
  ctx.lineWidth = 3;
  ctx.shadowColor = "#ff1a3d";
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(12, 0);
  ctx.lineTo(12, CANVAS_H);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(CANVAS_W - 12, 0);
  ctx.lineTo(CANVAS_W - 12, CANVAS_H);
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Lane dashes
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 2;
  ctx.setLineDash([30, 25]);
  ctx.lineDashOffset = -offset;
  for (let i = 1; i < LANE_COUNT; i++) {
    const x = i * LANE_WIDTH;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_H);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Distance markers
  ctx.fillStyle = "rgba(255,255,255,0.04)";
  ctx.font = "10px Orbitron, monospace";
  ctx.textAlign = "center";
  const markerSpacing = 120;
  for (let y = ((offset * 0.5) % markerSpacing) - markerSpacing; y < CANVAS_H; y += markerSpacing) {
    ctx.fillText("───", CANVAS_W / 2, y);
  }
}

function drawPlayerKart(ctx: CanvasRenderingContext2D, x: number) {
  const y = CANVAS_H - 90;
  // Shadow
  ctx.fillStyle = "rgba(255,26,61,0.1)";
  ctx.fillRect(x - KART_W / 2 - 3, y - 3, KART_W + 6, KART_H + 6);

  // Body
  ctx.fillStyle = "#1a1a1a";
  ctx.strokeStyle = "#ff1a3d";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - KART_W / 2, y, KART_W, KART_H, 6);
  ctx.fill();
  ctx.stroke();

  // Cockpit
  ctx.fillStyle = "#0d0d0d";
  ctx.fillRect(x - 10, y + 10, 20, 25);

  // Helmet
  ctx.fillStyle = "#00b4ff";
  ctx.beginPath();
  ctx.arc(x, y + 18, 7, 0, Math.PI * 2);
  ctx.fill();

  // Number
  ctx.fillStyle = "#ff1a3d";
  ctx.font = "bold 10px Orbitron, monospace";
  ctx.textAlign = "center";
  ctx.fillText("07", x, y + KART_H - 8);

  // Wheels
  ctx.fillStyle = "#333";
  ctx.fillRect(x - KART_W / 2 - 4, y + 5, 6, 14);
  ctx.fillRect(x + KART_W / 2 - 2, y + 5, 6, 14);
  ctx.fillRect(x - KART_W / 2 - 4, y + KART_H - 18, 6, 14);
  ctx.fillRect(x + KART_W / 2 - 2, y + KART_H - 18, 6, 14);

  // Exhaust glow
  ctx.fillStyle = "rgba(255,26,61,0.15)";
  ctx.beginPath();
  ctx.ellipse(x, y + KART_H + 8, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawObstacle(ctx: CanvasRenderingContext2D, obs: Obstacle) {
  const x = obs.x;
  const y = obs.y;

  if (obs.type === "kart") {
    // Enemy kart
    ctx.fillStyle = "#1a1a1a";
    ctx.strokeStyle = "#444";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x - OBSTACLE_W / 2, y, OBSTACLE_W, OBSTACLE_H, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#333";
    ctx.fillRect(x - 8, y + 10, 16, 20);
    ctx.fillStyle = "#666";
    ctx.beginPath();
    ctx.arc(x, y + 16, 5, 0, Math.PI * 2);
    ctx.fill();
    // Wheels
    ctx.fillStyle = "#292929";
    ctx.fillRect(x - OBSTACLE_W / 2 - 3, y + 5, 5, 12);
    ctx.fillRect(x + OBSTACLE_W / 2 - 2, y + 5, 5, 12);
    ctx.fillRect(x - OBSTACLE_W / 2 - 3, y + OBSTACLE_H - 16, 5, 12);
    ctx.fillRect(x + OBSTACLE_W / 2 - 2, y + OBSTACLE_H - 16, 5, 12);
  } else {
    // Barrier
    ctx.fillStyle = "#cc0020";
    ctx.strokeStyle = "#ff1a3d";
    ctx.lineWidth = 1;
    ctx.fillRect(x - 20, y, 40, 18);
    ctx.strokeRect(x - 20, y, 40, 18);
    // Stripes
    ctx.fillStyle = "#fff";
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(x - 18 + i * 11, y + 2, 5, 14);
    }
  }
}

function drawBoost(ctx: CanvasRenderingContext2D, boost: Boost, frame: number) {
  if (boost.collected) return;
  const pulse = Math.sin(frame * 0.08) * 2;
  ctx.shadowColor = "#00ff88";
  ctx.shadowBlur = 10 + pulse;
  ctx.fillStyle = "#00ff88";
  ctx.beginPath();
  ctx.arc(boost.x, boost.y, BOOST_R + pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  // + icon
  ctx.fillStyle = "#003322";
  ctx.font = "bold 14px Orbitron, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("+", boost.x, boost.y + 1);
  ctx.textBaseline = "alphabetic";
}

function drawHUD(ctx: CanvasRenderingContext2D, score: number, speed: number, boostCount: number) {
  // Score
  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.fillRect(0, 0, CANVAS_W, 44);
  ctx.fillStyle = "#fff";
  ctx.font = "bold 14px Orbitron, monospace";
  ctx.textAlign = "left";
  ctx.fillText(`${Math.floor(score)}m`, 16, 28);

  // Speed
  ctx.fillStyle = "#ff1a3d";
  ctx.textAlign = "right";
  ctx.fillText(`${Math.floor(speed * 30)} km/h`, CANVAS_W - 16, 28);

  // Boosts
  if (boostCount > 0) {
    ctx.fillStyle = "#00ff88";
    ctx.textAlign = "center";
    ctx.font = "10px Orbitron, monospace";
    ctx.fillText(`+${boostCount * 50}`, CANVAS_W / 2, 28);
  }
}

function drawGameOver(ctx: CanvasRenderingContext2D, score: number, highScore: number) {
  ctx.fillStyle = "rgba(5,5,5,0.85)";
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.fillStyle = "#ff1a3d";
  ctx.font = "bold 28px Orbitron, monospace";
  ctx.textAlign = "center";
  ctx.fillText("WRECKED", CANVAS_W / 2, CANVAS_H / 2 - 60);

  ctx.fillStyle = "#fff";
  ctx.font = "16px Orbitron, monospace";
  ctx.fillText(`${Math.floor(score)}m`, CANVAS_W / 2, CANVAS_H / 2 - 20);

  if (score >= highScore && highScore > 0) {
    ctx.fillStyle = "#00ff88";
    ctx.font = "12px Orbitron, monospace";
    ctx.fillText("NEW BEST!", CANVAS_W / 2, CANVAS_H / 2 + 10);
  }

  ctx.fillStyle = "#fff";
  ctx.font = "bold 12px Orbitron, monospace";
  ctx.fillText("Best: " + Math.floor(highScore) + "m", CANVAS_W / 2, CANVAS_H / 2 + 40);

  ctx.fillStyle = "rgba(255,26,61,0.15)";
  ctx.beginPath();
  ctx.roundRect(CANVAS_W / 2 - 80, CANVAS_H / 2 + 60, 160, 40, 8);
  ctx.fill();
  ctx.strokeStyle = "#ff1a3d";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = "#ff1a3d";
  ctx.font = "bold 14px Orbitron, monospace";
  ctx.fillText("RACE AGAIN", CANVAS_W / 2, CANVAS_H / 2 + 85);
}

// ── Component ──
export default function MiniGame() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<GameState | null>(null);
  const frameRef = useRef(0);
  const rafRef = useRef(0);
  const timersRef = useRef<ReturnType<typeof setInterval>[]>([]);
  const [phase, setPhase] = useState<"idle" | "playing" | "over">("idle");
  const [highScore, setHighScore] = useState(0);
  const lineRef = useRef<HTMLDivElement>(null);

  // Load high score
  useEffect(() => {
    try {
      const saved = localStorage.getItem("vs-highscore");
      if (saved) setHighScore(Number(saved));
    } catch {}
  }, []);

  const resetGame = useCallback((): GameState => {
    return {
      playerLane: 1,
      playerX: laneCenter(1),
      score: 0,
      speed: INITIAL_SPEED,
      obstacles: [],
      boosts: [],
      trackOffset: 0,
      alive: true,
      boostCount: 0,
    };
  }, []);

  const startGame = useCallback(() => {
    gameRef.current = resetGame();
    frameRef.current = 0;
    setPhase("playing");

    // Clear old timers
    timersRef.current.forEach(clearInterval);
    timersRef.current = [];

    const state = gameRef.current;

    // Speed ramp
    const speedTimer = setInterval(() => {
      if (state.alive) state.speed += SPEED_INCREMENT;
    }, SPEED_INTERVAL);
    timersRef.current.push(speedTimer);

    // Obstacle spawner
    const obsTimer = setInterval(() => {
      if (!state.alive) return;
      const lane = Math.floor(Math.random() * LANE_COUNT);
      const type = Math.random() < 0.3 ? "barrier" : "kart";
      state.obstacles.push({
        x: laneCenter(lane),
        y: -OBSTACLE_H,
        lane,
        type,
      });
      // Sometimes spawn a second obstacle in a different lane
      if (Math.random() < 0.3 && state.speed > 4) {
        let lane2 = Math.floor(Math.random() * LANE_COUNT);
        while (lane2 === lane) lane2 = Math.floor(Math.random() * LANE_COUNT);
        state.obstacles.push({
          x: laneCenter(lane2),
          y: -OBSTACLE_H - 40,
          lane: lane2,
          type: "kart",
        });
      }
    }, OBSTACLE_SPAWN_INTERVAL);
    timersRef.current.push(obsTimer);

    // Boost spawner
    const boostTimer = setInterval(() => {
      if (!state.alive) return;
      const lane = Math.floor(Math.random() * LANE_COUNT);
      state.boosts.push({
        x: laneCenter(lane),
        y: -BOOST_R * 2,
        lane,
        collected: false,
      });
    }, BOOST_SPAWN_INTERVAL);
    timersRef.current.push(boostTimer);
  }, [resetGame]);

  const endGame = useCallback(
    (score: number) => {
      timersRef.current.forEach(clearInterval);
      timersRef.current = [];
      setPhase("over");
      if (score > highScore) {
        setHighScore(score);
        try {
          localStorage.setItem("vs-highscore", String(Math.floor(score)));
        } catch {}
      }
    },
    [highScore]
  );

  // Input handling
  useEffect(() => {
    if (phase !== "playing") return;
    const canvas = canvasRef.current;
    const state = gameRef.current;
    if (!state || !canvas) return;

    // Keyboard
    const handleKey = (e: KeyboardEvent) => {
      if (!state.alive) return;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        state.playerLane = Math.max(0, state.playerLane - 1);
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        state.playerLane = Math.min(LANE_COUNT - 1, state.playerLane + 1);
      }
    };

    // Touch — on canvas only, prevents page scroll while playing
    let touchStartX = 0;
    let touchStartY = 0;
    let touchMoved = false;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchMoved = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      // Prevent page scroll when touching the game canvas
      e.preventDefault();
      const dx = e.touches[0].clientX - touchStartX;
      const dy = Math.abs(e.touches[0].clientY - touchStartY);
      // Only register horizontal swipes (ignore vertical scroll attempts)
      if (!touchMoved && Math.abs(dx) > 20 && Math.abs(dx) > dy) {
        touchMoved = true;
        if (!state.alive) return;
        if (dx < 0) state.playerLane = Math.max(0, state.playerLane - 1);
        else state.playerLane = Math.min(LANE_COUNT - 1, state.playerLane + 1);
        touchStartX = e.touches[0].clientX; // reset for chained swipes
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!state.alive || touchMoved) return;
      // Tap left/right half of canvas to steer
      const rect = canvas.getBoundingClientRect();
      const tapX = e.changedTouches[0].clientX - rect.left;
      if (tapX < rect.width / 2) {
        state.playerLane = Math.max(0, state.playerLane - 1);
      } else {
        state.playerLane = Math.min(LANE_COUNT - 1, state.playerLane + 1);
      }
    };

    window.addEventListener("keydown", handleKey);
    canvas.addEventListener("touchstart", handleTouchStart, { passive: true });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false });
    canvas.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("keydown", handleKey);
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleTouchEnd);
    };
  }, [phase]);

  // Game loop
  useEffect(() => {
    if (phase !== "playing" && phase !== "over") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const loop = () => {
      const state = gameRef.current;
      if (!state) return;
      frameRef.current++;
      const frame = frameRef.current;

      if (state.alive) {
        // Smooth lane movement
        const targetX = laneCenter(state.playerLane);
        state.playerX += (targetX - state.playerX) * 0.18;

        // Update track offset
        state.trackOffset += state.speed;
        state.score += state.speed * 0.05;

        // Move obstacles
        for (const obs of state.obstacles) {
          obs.y += state.speed;
        }
        // Move boosts
        for (const boost of state.boosts) {
          if (!boost.collected) boost.y += state.speed;
        }

        // Remove off-screen
        state.obstacles = state.obstacles.filter((o) => o.y < CANVAS_H + 60);
        state.boosts = state.boosts.filter(
          (b) => b.y < CANVAS_H + 30 || b.collected
        );

        // Collision detection — player
        const playerY = CANVAS_H - 90;
        const px1 = state.playerX - KART_W / 2 + 4;
        const px2 = state.playerX + KART_W / 2 - 4;
        const py1 = playerY + 4;
        const py2 = playerY + KART_H - 4;

        for (const obs of state.obstacles) {
          let ox1: number, ox2: number, oy1: number, oy2: number;
          if (obs.type === "kart") {
            ox1 = obs.x - OBSTACLE_W / 2 + 2;
            ox2 = obs.x + OBSTACLE_W / 2 - 2;
            oy1 = obs.y + 2;
            oy2 = obs.y + OBSTACLE_H - 2;
          } else {
            ox1 = obs.x - 20;
            ox2 = obs.x + 20;
            oy1 = obs.y;
            oy2 = obs.y + 18;
          }
          if (px1 < ox2 && px2 > ox1 && py1 < oy2 && py2 > oy1) {
            state.alive = false;
            endGame(state.score);
            break;
          }
        }

        // Boost collection
        for (const boost of state.boosts) {
          if (boost.collected) continue;
          const dx = state.playerX - boost.x;
          const dy = playerY + KART_H / 2 - boost.y;
          if (Math.sqrt(dx * dx + dy * dy) < KART_W / 2 + BOOST_R) {
            boost.collected = true;
            state.score += 50;
            state.boostCount++;
          }
        }
      }

      // ── Draw ──
      drawTrack(ctx, state.trackOffset);

      // Boosts (behind karts)
      for (const boost of state.boosts) {
        drawBoost(ctx, boost, frame);
      }

      // Obstacles
      for (const obs of state.obstacles) {
        drawObstacle(ctx, obs);
      }

      // Player
      if (state.alive) {
        drawPlayerKart(ctx, state.playerX);
      }

      // HUD
      drawHUD(ctx, state.score, state.speed, state.boostCount);

      // Game over screen
      if (!state.alive) {
        drawGameOver(ctx, state.score, highScore);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase, highScore, endGame]);

  // Click/touch handler for game over restart
  useEffect(() => {
    if (phase !== "over") return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const hitTest = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = CANVAS_W / rect.width;
      const scaleY = CANVAS_H / rect.height;
      const x = (clientX - rect.left) * scaleX;
      const y = (clientY - rect.top) * scaleY;
      // "RACE AGAIN" button area
      if (
        x > CANVAS_W / 2 - 80 &&
        x < CANVAS_W / 2 + 80 &&
        y > CANVAS_H / 2 + 60 &&
        y < CANVAS_H / 2 + 100
      ) {
        startGame();
      }
    };

    const handleClick = (e: MouseEvent) => hitTest(e.clientX, e.clientY);
    const handleTouch = (e: TouchEvent) => {
      e.preventDefault();
      hitTest(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
    };

    canvas.addEventListener("click", handleClick);
    canvas.addEventListener("touchend", handleTouch, { passive: false });
    return () => {
      canvas.removeEventListener("click", handleClick);
      canvas.removeEventListener("touchend", handleTouch);
    };
  }, [phase, startGame]);

  // Section GSAP animation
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
          sectionRef.current?.querySelectorAll(".game-title-word");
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,26,61,0.03)_0%,transparent_70%)]" />

      <div className="max-w-xl mx-auto relative">
        <div
          ref={lineRef}
          className="w-24 h-[2px] bg-gradient-to-r from-neon-red to-electric-blue mx-auto mb-8 origin-center"
        />

        <h2 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 overflow-hidden">
          <span className="game-title-word inline-block mr-3 text-white">
            Quick
          </span>
          <span className="game-title-word inline-block text-neon-red">
            Race
          </span>
        </h2>
        <p className="text-center text-white/40 font-[family-name:var(--font-orbitron)] text-sm tracking-[0.2em] uppercase mb-10">
          Dodge. Collect. Survive.
        </p>

        {/* Game container */}
        <div className="flex flex-col items-center gap-6">
          <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] shadow-[0_0_40px_rgba(0,0,0,0.5)]">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              className="block max-w-full h-auto bg-[#0a0a0a]"
              style={{ imageRendering: "auto" }}
            />

            {/* Start overlay */}
            {phase === "idle" && (
              <div className="absolute inset-0 bg-[#050505]/90 flex flex-col items-center justify-center gap-6 z-10">
                {/* Mini kart icon */}
                <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 text-neon-red">
                  <circle cx="18" cy="60" r="10" stroke="currentColor" strokeWidth="2" />
                  <circle cx="62" cy="60" r="10" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M8 54 L22 34 L58 32 L72 50"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="40" cy="26" rx="10" ry="8" stroke="#00b4ff" strokeWidth="2" />
                </svg>

                <button
                  onClick={startGame}
                  className="font-[family-name:var(--font-orbitron)] font-bold text-lg text-white bg-neon-red hover:bg-neon-red-dim px-10 py-4 rounded-xl transition-all duration-300 animate-pulse-glow hover:scale-105"
                >
                  Play Now
                </button>

                <div className="text-center text-white/30 text-xs space-y-1">
                  <p className="hidden sm:block">Arrow keys or A/D to steer</p>
                  <p className="sm:hidden">Tap left/right or swipe to steer</p>
                </div>

                {highScore > 0 && (
                  <p className="text-white/20 font-[family-name:var(--font-orbitron)] text-xs">
                    Best: {highScore}m
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Controls hint during play */}
          {phase === "playing" && (
            <div className="flex gap-4">
              <button
                onPointerDown={() => {
                  if (gameRef.current?.alive)
                    gameRef.current.playerLane = Math.max(
                      0,
                      gameRef.current.playerLane - 1
                    );
                }}
                className="w-14 h-14 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/40 active:bg-white/[0.08] active:text-white transition-all sm:hidden"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                onPointerDown={() => {
                  if (gameRef.current?.alive)
                    gameRef.current.playerLane = Math.min(
                      LANE_COUNT - 1,
                      gameRef.current.playerLane + 1
                    );
                }}
                className="w-14 h-14 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/40 active:bg-white/[0.08] active:text-white transition-all sm:hidden"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
