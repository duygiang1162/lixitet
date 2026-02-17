"use client";

import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { WheelSegment } from "@/data/wheelData";

export interface LuckyWheelRef {
  spin: () => void;
}

interface LuckyWheelProps {
  segments: WheelSegment[];
  onSpinEnd: (segment: WheelSegment) => void;
  isSpinning: boolean;
  setIsSpinning: (v: boolean) => void;
}

/**
 * Vòng quay Neo-Folk style – giống y hệt HTML gốc
 * - Conic gradient xen kẽ lucky-gold / paper-cream (8 ô)
 * - Viền ink-blue dày + ring lucky-gold
 * - Material icons trên mỗi segment – dùng trig để đặt đúng giữa ô
 * - Center hub hoa mai
 * - Chibi horse mascot (SVG) ở góc dưới trái
 * - Kim chỉ tam giác (pointer) phía trên
 */
const LuckyWheel = forwardRef<LuckyWheelRef, LuckyWheelProps>(
  ({ segments, onSpinEnd, isSpinning, setIsSpinning }, ref) => {
    const [rotation, setRotation] = useState(0);
    const wheelRef = useRef<HTMLDivElement>(null);

    const NUM_SEGMENTS = segments.length;
    const SEGMENT_ANGLE = 360 / NUM_SEGMENTS; // 45°

    // === ÂM THANH – Dùng chung 1 AudioContext, không tạo mới liên tục ===
    const audioCtxRef = useRef<AudioContext | null>(null);
    const getAudioCtx = useCallback(() => {
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioContext();
      }
      return audioCtxRef.current;
    }, []);

    const playTickSound = useCallback(() => {
      try {
        const ctx = getAudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 800 + Math.random() * 400;
        osc.type = "sine";
        gain.gain.value = 0.08;
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.04);
      } catch { /* silent */ }
    }, [getAudioCtx]);

    const playWinSound = useCallback(() => {
      try {
        const ctx = getAudioCtx();
        const notes = [523, 659, 784, 1047];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.value = freq;
          osc.type = "sine";
          gain.gain.value = 0.12;
          gain.gain.exponentialRampToValueAtTime(
            0.001,
            ctx.currentTime + 0.25 + i * 0.12
          );
          osc.start(ctx.currentTime + i * 0.12);
          osc.stop(ctx.currentTime + 0.25 + i * 0.12);
        });
      } catch { /* silent */ }
    }, [getAudioCtx]);

    // === QUAY ===
    const handleSpin = useCallback(() => {
      if (isSpinning) return;
      setIsSpinning(true);

      // Quay thêm 5-7 vòng + góc ngẫu nhiên
      const extraSpins = 5 + Math.floor(Math.random() * 3);
      const randomAngle = Math.random() * 360;
      const totalRotation = rotation + extraSpins * 360 + randomAngle;

      setRotation(totalRotation);

      // Tiếng tick khi quay – 150ms interval (nhẹ hơn cho mobile)
      const tickInterval = setInterval(playTickSound, 150);

      // Sau 4.5s animation xong → xác định kết quả
      setTimeout(() => {
        clearInterval(tickInterval);
        playWinSound();

        /**
         * Tính segment trúng:
         * Kim chỉ (chibi horse) ở góc dưới trái ≈ 225° tính từ 12h (chiều kim đồng hồ).
         * Wheel có offset SEGMENT_ANGLE/2 ban đầu.
         * Vị trí kim trong hệ tọa độ conic = 225° - SEGMENT_ANGLE/2
         * normalizedAngle = tổng góc quay % 360
         * Ô trúng = ô mà kim chỉ vào sau khi quay
         */
        const POINTER_ANGLE = 225 - SEGMENT_ANGLE / 2; // vị trí kim trong hệ conic (đã trừ offset)
        const normalizedAngle = totalRotation % 360;
        const winningIndex = Math.floor(
          ((POINTER_ANGLE - normalizedAngle % 360 + 360) % 360) / SEGMENT_ANGLE
        );
        const winner = segments[winningIndex % NUM_SEGMENTS];

        setIsSpinning(false);
        onSpinEnd(winner);
      }, 4500);
    }, [
      isSpinning,
      rotation,
      segments,
      onSpinEnd,
      setIsSpinning,
      playTickSound,
      playWinSound,
      NUM_SEGMENTS,
      SEGMENT_ANGLE,
    ]);

    // Expose spin() cho page.tsx gọi qua ref
    useImperativeHandle(ref, () => ({ spin: handleSpin }), [handleSpin]);

    /**
     * Tính vị trí icon bằng trigonometry
     *
     * Conic-gradient segment 0: 0°–45° (tính từ 12h, chiều kim đồng hồ).
     * Tâm segment i ở i * 45°.
     * sin/cos bắt đầu từ 3h → trừ 90° để chuyển về 12h.
     * Icon cách tâm ~35% bán kính.
     */
    const WHEEL_SIZE = 340;
    const ICON_RADIUS = WHEEL_SIZE * 0.35;
    const WHEEL_CENTER = WHEEL_SIZE / 2;

    return (
      <div className="relative flex items-center justify-center mb-8">

        {/* === VÒNG QUAY CHÍNH === */}
        <div
          className="relative h-[340px] w-[340px] overflow-hidden rounded-full border-[6px] border-ink-blue bg-ink-blue shadow-hard ring-4 ring-lucky-gold/50"
        >
          {/* Phần quay – xoay theo rotation state */}
          <div
            ref={wheelRef}
            className="absolute inset-0 h-full w-full rounded-full bg-paper-cream"
            style={{
              transform: `rotate(${rotation + SEGMENT_ANGLE / 2}deg)`,
              transition: isSpinning
                ? "transform 4.5s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
                : "none",
              willChange: isSpinning ? "transform" : "auto",
            }}
          >
            {/* Conic gradient – dynamic based on segments */}
            <div
              className="h-full w-full rounded-full"
              style={{
                background: `conic-gradient(${segments
                  .map((seg, i) => {
                    const pct = 100 / segments.length;
                    return `${seg.color} ${i * pct}% ${(i + 1) * pct}%`;
                  })
                  .join(", ")})`,
              }}
            />

            {/* === Icons trên wheel === */}
            <div className="absolute inset-0">
              {segments.map((seg, i) => {
                const angleDeg = i * SEGMENT_ANGLE;
                const angleRad = ((angleDeg - 90) * Math.PI) / 180;
                const x = WHEEL_CENTER + ICON_RADIUS * Math.cos(angleRad);
                const y = WHEEL_CENTER + ICON_RADIUS * Math.sin(angleRad);

                return (
                  <div
                    key={seg.id}
                    className="absolute text-ink-blue flex items-center justify-center"
                    style={{
                      left: `${x}px`,
                      top: `${y}px`,
                      transform: `translate(-50%, -50%) rotate(${angleDeg}deg)`,
                      width: "36px",
                      height: "36px",
                    }}
                  >
                    <span className="material-symbols-outlined text-3xl font-bold">
                      {seg.icon}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* === CENTER HUB – Hoa mai === */}
          <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-ink-blue bg-lucky-gold shadow-sm z-20">
            <span
              className="material-symbols-outlined text-tet-red text-4xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_florist
            </span>
          </div>
        </div>

        {/* === CHIBI HORSE – Kim chỉ ô trúng (góc dưới trái) === */}
        <div
          className="absolute -bottom-8 -left-4 z-30 w-28 h-28"
          style={{ animation: "bounceGentle 3s ease-in-out infinite" }}
        >
          <svg className="w-full h-full drop-shadow-lg" viewBox="0 0 100 100">
            <g transform="rotate(-10 50 50)">
              {/* Tai */}
              <path d="M30 30 L40 10 L50 30 Z" fill="#FFC8DD" stroke="#1D3557" strokeWidth="3" />
              <path d="M60 30 L70 10 L80 30 Z" fill="#FFC8DD" stroke="#1D3557" strokeWidth="3" />
              {/* Mặt */}
              <circle cx="55" cy="55" r="35" fill="#F1FAEE" stroke="#1D3557" strokeWidth="3" />
              {/* Mũi */}
              <ellipse cx="55" cy="65" rx="15" ry="12" fill="#FFC8DD" opacity="0.6" />
              {/* Mắt tròn + highlight */}
              <circle cx="45" cy="50" r="4" fill="#1D3557" />
              <circle cx="65" cy="50" r="4" fill="#1D3557" />
              <circle cx="47" cy="48" r="1.5" fill="#F1FAEE" />
              <circle cx="67" cy="48" r="1.5" fill="#F1FAEE" />
              {/* Má hồng */}
              <circle cx="38" cy="60" r="5" fill="#FFC8DD" opacity="0.5" />
              <circle cx="72" cy="60" r="5" fill="#FFC8DD" opacity="0.5" />
              {/* Miệng cười */}
              <path d="M48 67 Q55 74 62 67" fill="none" stroke="#1D3557" strokeWidth="2.5" strokeLinecap="round" />
              {/* Bờm đỏ */}
              <path d="M40 25 Q30 35 25 50 Q20 65 30 75" fill="none" stroke="#E63946" strokeWidth="6" strokeLinecap="round" />
            </g>
          </svg>
        </div>

      </div>
    );
  }
);

LuckyWheel.displayName = "LuckyWheel";
export default LuckyWheel;
