"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WheelSegment, TET_WISHES } from "@/data/wheelData";

interface ResultPopupProps {
  isOpen: boolean;
  segment: WheelSegment | null;
  onComplete: () => void;
  onClose: () => void;
}

/**
 * Popup kết quả – Neo-Folk Prize Reveal
 * Thiết kế giống y hệt chucmung.html:
 * - Backdrop ink-blue/90 + blur
 * - Glow effect lucky-gold
 * - Confetti decorations
 * - Phong bì đỏ (red envelope) với coins bay ra
 * - Card paper-cream, neo-stroke, hard shadow
 * - Nút pop-teal hard shadow style
 */
export default function ResultPopup({
  isOpen,
  segment,
  onComplete,
  onClose,
}: ResultPopupProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [savedImageUrl, setSavedImageUrl] = useState<string | null>(null);

  /**
   * Vẽ ảnh kết quả bằng Canvas API thuần — không phụ thuộc html2canvas
   * Hoạt động trên mọi mobile browser
   */
  const handleSaveImage = useCallback(async () => {
    if (!segment || isSaving) return;
    setIsSaving(true);

    try {
      const W = 600;
      const H = 860;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d")!;

      // === Background ===
      ctx.fillStyle = "#1D3557";
      ctx.fillRect(0, 0, W, H);

      // === Decorative border ===
      ctx.strokeStyle = "#FFD166";
      ctx.lineWidth = 6;
      const r = 24;
      ctx.beginPath();
      ctx.roundRect(20, 20, W - 40, H - 40, r);
      ctx.stroke();

      // Inner card
      ctx.fillStyle = "#F1FAEE";
      ctx.beginPath();
      ctx.roundRect(40, 40, W - 80, H - 80, r);
      ctx.fill();
      ctx.strokeStyle = "#1D3557";
      ctx.lineWidth = 4;
      ctx.stroke();

      // === Red envelope shape ===
      const envW = 140;
      const envH = 170;
      const envX = W / 2 - envW / 2;
      const envY = 70;

      // Envelope body
      ctx.fillStyle = "#E63946";
      ctx.beginPath();
      ctx.roundRect(envX, envY, envW, envH, 12);
      ctx.fill();
      ctx.strokeStyle = "#1D3557";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Gold circle badge
      ctx.fillStyle = "#FFD166";
      ctx.beginPath();
      ctx.arc(W / 2, envY + envH / 2, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1D3557";
      ctx.lineWidth = 3;
      ctx.stroke();

      // "TẾT" text
      ctx.fillStyle = "#1D3557";
      ctx.font = "bold 22px 'Baloo 2', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("TẾT", W / 2, envY + envH / 2 + 1);

      // === Title ===
      const isLucky = segment.id !== 5;
      ctx.fillStyle = "#1D3557";
      ctx.font = "bold 28px 'Baloo 2', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        isLucky ? "🎉 Lộc về! Lộc về! 🎉" : "🍀 Chúc May Mắn! 🍀",
        W / 2,
        290
      );

      // === Amount ===
      ctx.fillStyle = "#E63946";
      ctx.font = "bold 52px 'Fredoka One', 'Baloo 2', sans-serif";
      ctx.fillText(segment.amount, W / 2, 370);

      // === Subtitle ===
      if (isLucky) {
        ctx.fillStyle = "#1D3557";
        ctx.font = "16px 'Nunito', sans-serif";
        ctx.globalAlpha = 0.6;
        ctx.fillText("Chúc mừng bạn đã nhận được lì xì may mắn!", W / 2, 420);
        ctx.globalAlpha = 1;
      }

      // === Challenge box ===
      const boxW = W - 140;
      const boxH = 90;
      const boxX = 70;
      const boxY = 450;

      ctx.fillStyle = "rgba(255,209,102,0.15)";
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 16);
      ctx.fill();
      ctx.strokeStyle = "#1D3557";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#1D3557";
      ctx.globalAlpha = 0.5;
      ctx.font = "bold 12px 'Baloo 2', sans-serif";
      ctx.fillText("🎯 THỬ THÁCH", W / 2, boxY + 25);
      ctx.globalAlpha = 1;

      ctx.font = "bold 20px 'Nunito', sans-serif";
      ctx.fillStyle = "#1D3557";
      // Wrap challenge text
      const maxLineW = boxW - 30;
      const words = segment.challenge.split(" ");
      let line = "";
      let lineY = boxY + 55;
      for (const word of words) {
        const test = line + word + " ";
        if (ctx.measureText(test).width > maxLineW && line) {
          ctx.fillText(line.trim(), W / 2, lineY);
          line = word + " ";
          lineY += 26;
        } else {
          line = test;
        }
      }
      ctx.fillText(line.trim(), W / 2, lineY);

      // === Câu chúc Tết ngẫu nhiên ===
      const wish = TET_WISHES[Math.floor(Math.random() * TET_WISHES.length)];
      
      // Wish background ribbon
      ctx.fillStyle = "#E63946";
      ctx.beginPath();
      ctx.roundRect(60, 580, W - 120, 50, 12);
      ctx.fill();
      ctx.strokeStyle = "#1D3557";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Wish text
      ctx.fillStyle = "#F1FAEE";
      ctx.font = "bold 18px 'Nunito', 'Baloo 2', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(wish, W / 2, 610);

      // === Decorative elements ===
      // Gold coins
      const drawCoin = (x: number, y: number, size: number) => {
        ctx.fillStyle = "#FFD166";
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#1D3557";
        ctx.lineWidth = 2;
        ctx.stroke();
      };
      drawCoin(90, 310, 12);
      drawCoin(510, 340, 16);
      drawCoin(120, 400, 8);
      drawCoin(480, 280, 10);

      // Stars
      ctx.fillStyle = "#FFD166";
      ctx.font = "24px sans-serif";
      ctx.fillText("✨", 100, 500);
      ctx.fillText("✨", 490, 460);

      // === Footer branding ===
      ctx.fillStyle = "#1D3557";
      ctx.globalAlpha = 0.4;
      ctx.font = "14px 'Nunito', sans-serif";
      ctx.fillText("🧧 Lì Xì Tết Bính Ngọ 2026 🐴", W / 2, H - 80);
      ctx.globalAlpha = 1;

      // Watermark line
      ctx.strokeStyle = "#FFD166";
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.moveTo(120, H - 60);
      ctx.lineTo(W - 120, H - 60);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Convert to blob and show preview
      const dataUrl = canvas.toDataURL("image/png");
      setSavedImageUrl(dataUrl);
    } catch {
      /* silent */
    } finally {
      setIsSaving(false);
    }
  }, [segment, isSaving]);

  const closeSavedImage = useCallback(() => {
    setSavedImageUrl(null);
  }, []);

  if (!segment) return null;

  const isLucky = segment.id !== 5; // id=5 là "Chúc may mắn"

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* === BACKDROP – ink-blue/95 (no blur for mobile perf) === */}
          <motion.div
            className="fixed inset-0 bg-ink-blue/95 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* === MODAL CONTAINER === */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-sm flex flex-col items-center"
              initial={{ scale: 0.5, opacity: 0, y: 60 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0, y: 60 }}
              transition={{ type: "spring", damping: 18, stiffness: 280 }}
            >
              {/* === CONFETTI DECORATIONS === */}
              <div className="absolute -top-20 left-0 w-full h-full pointer-events-none">
                <motion.div
                  className="absolute top-0 left-[10%] w-3 h-3 bg-lucky-gold rounded-full"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
                />
                <motion.div
                  className="absolute top-10 right-[20%] w-4 h-4 bg-pop-teal rotate-45"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute -top-5 left-[30%] w-2 h-8 bg-paper-cream rotate-12"
                  animate={{ rotate: [12, -12, 12] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute top-5 right-[10%] w-3 h-3 bg-tet-red rounded-full"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                />
                <motion.div
                  className="absolute top-16 left-[5%] w-2 h-2 bg-pop-teal rounded-full"
                  animate={{ scale: [0.5, 1.2, 0.5] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                />
                <motion.div
                  className="absolute top-2 right-[35%] w-3 h-6 bg-lucky-gold rotate-[-20deg]"
                  animate={{ rotate: [-20, 20, -20] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>

              {/* === GLOW EFFECT === */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-lucky-gold/30 rounded-full blur-3xl -z-10" />

              {/* === MAIN CARD === */}
              <div
                className="w-full bg-paper-cream border-[3px] border-ink-blue rounded-[2rem] shadow-hard p-6 flex flex-col items-center text-center relative overflow-visible mt-12"
              >

                {/* === PHONG BÌ ĐỎ (Red Envelope) – nằm trên card === */}
                <div className="absolute -top-24 w-48 h-48 flex items-center justify-center">
                  <motion.div
                    className="relative w-full h-full"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {/* Envelope Body */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-40 bg-tet-red border-[3px] border-ink-blue rounded-lg shadow-hard-sm z-10 flex items-center justify-center overflow-hidden">
                      {/* Decorative circle */}
                      <div className="absolute bottom-[-20px] left-[-20px] w-20 h-20 bg-tet-red border-4 border-yellow-500/30 rounded-full" />
                      {/* "TẾT" badge */}
                      <div className="w-12 h-12 bg-lucky-gold rounded-full border-4 border-yellow-300 flex items-center justify-center shadow-inner">
                        <span className="font-display text-ink-blue text-xl font-bold">TẾT</span>
                      </div>
                    </div>

                    {/* Envelope Flap (Open) */}
                    <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 w-32 h-20 bg-red-500 border-[3px] border-ink-blue rounded-t-lg origin-bottom -rotate-12 z-0" />

                    {/* Coins flying out */}
                    <motion.div
                      className="absolute bottom-24 left-10 w-6 h-6 bg-lucky-gold rounded-full border-2 border-ink-blue z-20 flex items-center justify-center"
                      animate={{ y: [0, -8, 0], rotate: [0, 15, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                    >
                      <div className="w-2 h-2 border border-ink-blue opacity-50" />
                    </motion.div>
                    <motion.div
                      className="absolute bottom-32 right-8 w-8 h-8 bg-lucky-gold rounded-full border-2 border-ink-blue z-20 flex items-center justify-center"
                      animate={{ y: [0, -10, 0], rotate: [0, -20, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                    >
                      <div className="w-3 h-3 border border-ink-blue opacity-50" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Spacer cho phong bì nhô lên */}
                <div className="h-20 w-full" />

                {/* === TIÊU ĐỀ === */}
                <motion.h2
                  className="font-display text-2xl text-ink-blue uppercase tracking-wide mb-2 mt-4 rotate-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {isLucky ? "🎉 Lộc về! Lộc về! 🎉" : "🍀 Chúc May Mắn! 🍀"}
                </motion.h2>

                {/* === SỐ TIỀN === */}
                <motion.div
                  className="relative py-4 w-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.35, type: "spring", stiffness: 300 }}
                >
                  <span className="font-numbers text-5xl text-tet-red drop-shadow-[2px_2px_0px_rgba(29,53,87,0.2)] block">
                    {segment.amount}
                  </span>
                  {/* Decorative stars */}
                  <motion.span
                    className="material-symbols-outlined absolute top-2 right-4 text-lucky-gold"
                    style={{ fontSize: "24px", fontVariationSettings: "'FILL' 1" }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  >
                    star
                  </motion.span>
                  <motion.span
                    className="material-symbols-outlined absolute bottom-2 left-6 text-pop-teal"
                    style={{ fontSize: "20px", fontVariationSettings: "'FILL' 1" }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    pentagon
                  </motion.span>
                </motion.div>

                {/* === MÔ TẢ / THỬ THÁCH === */}
                <motion.div
                  className="mb-6"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {isLucky ? (
                    <>
                      <p className="font-body text-ink-blue/70 text-sm mb-2 max-w-[220px] mx-auto leading-tight">
                        Chúc mừng bạn đã nhận được lì xì may mắn đầu năm!
                      </p>
                      <div className="bg-lucky-gold/15 border-2 border-ink-blue rounded-2xl px-4 py-3 shadow-hard-sm">
                        <p className="text-ink-blue/60 text-xs mb-1 font-bold font-display uppercase tracking-wide">
                          🎯 Thử thách
                        </p>
                        <p className="text-ink-blue text-lg font-bold font-body leading-relaxed">
                          {segment.challenge}
                        </p>
                      </div>
                    </>
                  ) : (
                    <p className="text-ink-blue text-lg font-bold font-body leading-relaxed">
                      {segment.challenge}
                    </p>
                  )}
                </motion.div>

                {/* === NÚT HÀNH ĐỘNG – Hard shadow style === */}
                {isLucky ? (
                  <motion.button
                    className="group relative w-full mb-4"
                    onClick={onComplete}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    {/* Shadow layer */}
                    <div className="absolute inset-0 bg-ink-blue rounded-full translate-y-1 translate-x-1 group-active:translate-y-0 group-active:translate-x-0 transition-transform" />
                    {/* Button face */}
                    <div className="relative flex items-center justify-center w-full py-3.5 px-6 bg-pop-teal border-2 border-ink-blue rounded-full text-ink-blue font-display font-bold text-lg uppercase tracking-wider group-active:translate-y-1 group-active:translate-x-1 transition-transform">
                      <span className="material-symbols-outlined mr-2" style={{ fontVariationSettings: "'FILL' 1" }}>
                        savings
                      </span>
                      Nhận Ngay
                    </div>
                  </motion.button>
                ) : (
                  <motion.button
                    className="group relative w-full mb-4"
                    onClick={onClose}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <div className="absolute inset-0 bg-ink-blue rounded-full translate-y-1 translate-x-1 group-active:translate-y-0 group-active:translate-x-0 transition-transform" />
                    <div className="relative flex items-center justify-center w-full py-3.5 px-6 bg-lucky-gold border-2 border-ink-blue rounded-full text-ink-blue font-display font-bold text-lg uppercase tracking-wider group-active:translate-y-1 group-active:translate-x-1 transition-transform">
                      <span className="material-symbols-outlined mr-2">
                        cached
                      </span>
                      Quay Lại
                    </div>
                  </motion.button>
                )}

                {/* === NÚT PHỤ – Lưu Ảnh + Chia sẻ === */}
                {isLucky && (
                  <motion.div
                    className="flex items-center justify-center gap-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    <button
                      onClick={handleSaveImage}
                      disabled={isSaving}
                      className="flex items-center justify-center gap-1.5 text-ink-blue font-body font-bold text-sm group disabled:opacity-50"
                    >
                      <span
                        className="material-symbols-outlined group-active:scale-125 transition-transform"
                        style={{ fontSize: "20px", fontVariationSettings: "'FILL' 1" }}
                      >
                        {isSaving ? "hourglass_top" : "photo_camera"}
                      </span>
                      <span className="border-b-2 border-ink-blue/30">
                        {isSaving ? "Đang lưu..." : "Lưu Ảnh"}
                      </span>
                    </button>
                    <button
                      onClick={onClose}
                      className="flex items-center justify-center gap-1.5 text-ink-blue font-body font-bold text-sm group"
                    >
                      <span className="material-symbols-outlined group-active:scale-125 transition-transform" style={{ fontSize: "20px" }}>
                        share
                      </span>
                      <span className="border-b-2 border-ink-blue/30">
                        Khoe Facebook
                      </span>
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>

        </>
      )}

      {/* === PREVIEW ẢNH ĐÃ LƯU === */}
      {savedImageUrl && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/90 z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={closeSavedImage}
          />
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center p-6 gap-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {/* Hướng dẫn */}
            <p className="font-body text-white text-sm text-center">
              📱 <strong>Nhấn giữ ảnh</strong> để lưu về máy
            </p>

            {/* Ảnh preview */}
            <img
              src={savedImageUrl}
              alt="Kết quả lì xì"
              className="w-full max-w-xs rounded-2xl border-[3px] border-lucky-gold shadow-hard"
            />

            {/* Nút đóng */}
            <button
              onClick={closeSavedImage}
              className="flex items-center gap-2 px-6 py-2.5 bg-paper-cream border-2 border-ink-blue rounded-full font-display font-bold text-sm text-ink-blue shadow-hard-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              <span className="material-symbols-outlined text-sm">close</span>
              Đóng
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
