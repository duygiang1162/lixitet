"use client";

/**
 * Hoa rơi + ánh vàng – PHIÊN BẢN TỐI ƯU MOBILE
 *
 * Thay đổi so với bản cũ:
 * - Giảm từ 12 petals → 6, 16 sparkles → 8
 * - Dùng CSS shapes thay emoji (emoji render rất chậm trên một số Android)
 * - Dùng pure CSS animation (không Framer Motion, không JS re-render)
 * - will-change: transform trên mỗi petal
 */

// Tính sẵn 1 lần, không dùng useState/useEffect → 0 re-render
const PETALS = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  left: `${12 + (i * 17) % 88}%`,
  size: 10 + (i * 3) % 8,
  delay: (i * 1.3) % 7,
  duration: 7 + (i * 1.7) % 5,
  color: i % 3 === 0 ? "#FFC8DD" : i % 3 === 1 ? "#FFD166" : "#F1FAEE",
}));

const SPARKLES = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: `${8 + (i * 13) % 85}%`,
  top: `${10 + (i * 11) % 80}%`,
  delay: (i * 0.8) % 4,
  duration: 2.5 + (i * 0.6) % 2,
}));

export default function FallingPetals() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[1] overflow-hidden"
      aria-hidden="true"
    >
      {/* Hoa rơi – CSS shapes tròn/oval thay emoji */}
      {PETALS.map((p) => (
        <div
          key={`p-${p.id}`}
          className="petal"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.3}px`,
            backgroundColor: p.color,
            borderRadius: "50% 50% 50% 0",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            opacity: 0.7,
            willChange: "transform",
          }}
        />
      ))}

      {/* Sparkle dots */}
      {SPARKLES.map((s) => (
        <div
          key={`s-${s.id}`}
          className="sparkle-dot"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            willChange: "transform, opacity",
          }}
        />
      ))}
    </div>
  );
}
