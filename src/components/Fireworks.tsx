"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TET_WISHES } from "@/data/wheelData";

interface FireworksProps {
  isActive: boolean;
  onFinish: () => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  tx: number;
  ty: number;
}

interface Burst {
  id: number;
  cx: number;
  cy: number;
  particles: Particle[];
}

/**
 * Pháo hoa Neo-Folk style
 * Dùng palette: tet-red, lucky-gold, pop-teal, soft-pink, paper-cream
 */
export default function Fireworks({ isActive, onFinish }: FireworksProps) {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [wish, setWish] = useState("");

  useEffect(() => {
    if (!isActive) {
      setBursts([]);
      return;
    }

    setWish(TET_WISHES[Math.floor(Math.random() * TET_WISHES.length)]);

    // Neo-Folk palette colors
    const colors = [
      "#FFD166",
      "#E63946",
      "#06D6A0",
      "#FFC8DD",
      "#F1FAEE",
      "#FF6659",
      "#1D3557",
    ];
    const newBursts: Burst[] = [];

    for (let b = 0; b < 3; b++) {
      const cx = 20 + Math.random() * 60;
      const cy = 15 + Math.random() * 40;
      const particles: Particle[] = [];

      for (let p = 0; p < 10; p++) {
        const angle = (p / 10) * Math.PI * 2;
        const distance = 60 + Math.random() * 80;
        particles.push({
          id: p,
          x: 0,
          y: 0,
          color: colors[Math.floor(Math.random() * colors.length)],
          tx: Math.cos(angle) * distance,
          ty: Math.sin(angle) * distance,
        });
      }

      newBursts.push({ id: b, cx, cy, particles });
    }

    setBursts(newBursts);

    const timer = setTimeout(() => {
      onFinish();
    }, 4000);

    return () => clearTimeout(timer);
  }, [isActive, onFinish]);

  // Âm thanh pháo hoa
  useEffect(() => {
    if (!isActive) return;
    try {
      const ctx = new AudioContext();
      for (let i = 0; i < 3; i++) {
        const noise = ctx.createOscillator();
        const gain = ctx.createGain();
        noise.connect(gain);
        gain.connect(ctx.destination);
        noise.type = "sawtooth";
        noise.frequency.value = 200 + Math.random() * 300;
        gain.gain.value = 0.08;
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + 0.5 + i * 0.3
        );
        noise.start(ctx.currentTime + i * 0.3);
        noise.stop(ctx.currentTime + 0.5 + i * 0.3);
      }
    } catch {}
  }, [isActive]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className="fixed inset-0 z-[60] pointer-events-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onFinish}
        >
          <div className="absolute inset-0 bg-ink-blue/80" />

          {/* Particles */}
          {bursts.map((burst, bi) => (
            <motion.div
              key={burst.id}
              className="absolute"
              style={{ left: `${burst.cx}%`, top: `${burst.cy}%` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: bi * 0.4 }}
            >
              {burst.particles.map((p) => (
                <div
                  key={p.id}
                  className="firework-particle"
                  style={
                    {
                      backgroundColor: p.color,
                      "--tx": `${p.tx}px`,
                      "--ty": `${p.ty}px`,
                      animationDelay: `${bi * 0.4}s`,
                      boxShadow: `0 0 6px ${p.color}`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </motion.div>
          ))}

          {/* Emoji pháo hoa – giảm còn 5 cho nhẹ mobile */}
          {["🎆", "✨", "🎊", "🎉", "⭐"].map((emoji, i) => (
            <motion.div
              key={`emoji-${i}`}
              className="absolute text-3xl"
              style={{
                left: `${15 + i * 18}%`,
                top: `${12 + (i % 3) * 15}%`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 0] }}
              transition={{ duration: 1.2, delay: 0.3 + i * 0.25, ease: "easeOut" }}
            >
              {emoji}
            </motion.div>
          ))}

          {/* Lời chúc Tết - Neo-Folk card */}
          <motion.div
            className="absolute inset-x-0 bottom-[25%] flex flex-col items-center px-6"
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.8, type: "spring", damping: 15 }}
          >
            <div className="rounded-3xl border-[3px] border-ink-blue bg-paper-cream p-6 shadow-hard max-w-sm w-full">
              <p className="text-4xl mb-3 text-center">🐴</p>
              <h3 className="font-display text-2xl font-extrabold text-center mb-2 text-tet-red drop-shadow-[1px_1px_0_rgba(29,53,87,0.3)]">
                Tết Bính Ngọ 2026
              </h3>
              <p className="text-ink-blue text-center text-lg font-bold font-body leading-relaxed">
                {wish}
              </p>
              <p className="text-ink-blue/40 text-sm text-center mt-4 font-display font-bold">
                Chạm để đóng
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
