"use client";

/**
 * Bảng Vàng – Coming Soon Placeholder
 * Neo-Folk style with chibi horse mascot
 */
export default function BangVang() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 px-6 py-12 pb-8">
      {/* Chibi ngựa */}
      <div className="relative">
        <div className="w-32 h-32 bg-paper-cream border-[3px] border-ink-blue rounded-full shadow-hard flex items-center justify-center">
          <span className="material-symbols-outlined text-6xl text-lucky-gold" style={{ fontVariationSettings: "'FILL' 1" }}>
            emoji_events
          </span>
        </div>
        {/* Badge "Sắp ra mắt" */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-pop-teal border-2 border-ink-blue rounded-full px-3 py-0.5 shadow-hard-sm whitespace-nowrap">
          <span className="font-display text-xs font-bold text-ink-blue uppercase tracking-wide">
            Coming Soon
          </span>
        </div>
      </div>

      {/* Nội dung */}
      <div className="text-center max-w-[280px]">
        <h2 className="font-display text-3xl font-extrabold text-lucky-gold drop-shadow-[2px_2px_0_rgba(29,53,87,1)] tracking-wide mb-3">
          🏆 Bảng Vàng
        </h2>
        <p className="font-body text-sm text-white/80 leading-relaxed mb-1">
          Tính năng <span className="text-lucky-gold font-bold">Bảng Vàng</span> đang được phát triển.
        </p>
        <p className="font-body text-sm text-white/60 leading-relaxed">
          Sẽ hiển thị danh sách những người chơi may mắn nhất Tết Bính Ngọ 2026! 🐴✨
        </p>
      </div>

      {/* Construction deco */}
      <div className="flex items-center gap-2 mt-2">
        <span className="material-symbols-outlined text-lucky-gold/60 animate-[bounceGentle_2s_ease-in-out_infinite]">
          construction
        </span>
        <span className="font-body text-xs text-white/40 uppercase tracking-widest">
          Đang xây dựng
        </span>
        <span className="material-symbols-outlined text-lucky-gold/60 animate-[bounceGentle_2s_ease-in-out_infinite_0.5s]">
          construction
        </span>
      </div>

      {/* Gợi ý */}
      <div className="w-full bg-paper-cream/10 border-2 border-white/10 rounded-2xl p-4 mt-2">
        <div className="flex gap-3 items-start">
          <span className="material-symbols-outlined text-pop-teal text-xl shrink-0 mt-0.5">
            info
          </span>
          <div>
            <p className="font-display text-sm font-bold text-paper-cream mb-1">
              Bạn có biết?
            </p>
            <p className="font-body text-xs text-white/60 leading-relaxed">
              Quay vòng quay để nhận lì xì và hoàn thành thử thách. Kết quả sẽ được ghi nhận trên Bảng Vàng khi tính năng ra mắt!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
