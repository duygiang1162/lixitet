"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import FallingPetals from "@/components/FallingPetals";
import TetHeader from "@/components/TetHeader";
import LuckyWheel, { LuckyWheelRef } from "@/components/LuckyWheel";
import ResultPopup from "@/components/ResultPopup";
import Fireworks from "@/components/Fireworks";
import TuiLoc from "@/components/TuiLoc";
import BangVang from "@/components/BangVang";
import { WheelSegment, SEGMENTS as DEFAULT_SEGMENTS } from "@/data/wheelData";

/**
 * Trang chính - Neo-Folk Tet 2026 - The Courtyard
 *
 * Layout giống y hệt HTML gốc:
 * - Decorative cloud layers
 * - Header: user pill + token counter
 * - Main: wheel + game title
 * - Bottom: spin button + info + bottom nav bar
 */

type GameState = "idle" | "spinning" | "result" | "fireworks";
type TabId = "home" | "config" | "leaderboard";

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("idle");
  const [currentSegment, setCurrentSegment] = useState<WheelSegment | null>(
    null
  );
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinCount, setSpinCount] = useState(5);
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [segments, setSegments] = useState<WheelSegment[]>(DEFAULT_SEGMENTS);
  const wheelRef = useRef<LuckyWheelRef>(null);

  // === Đồng bộ tab với URL hash ===
  const VALID_TABS: TabId[] = ["home", "config", "leaderboard"];

  const getTabFromHash = useCallback((): TabId => {
    const hash = window.location.hash.replace("#", "");
    return VALID_TABS.includes(hash as TabId) ? (hash as TabId) : "home";
  }, []);

  // Đọc hash khi mount
  useEffect(() => {
    setActiveTab(getTabFromHash());

    const onHashChange = () => setActiveTab(getTabFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [getTabFromHash]);

  // Chuyển tab = đổi hash (thanh địa chỉ thay đổi, nút back hoạt động)
  const switchTab = useCallback((tab: TabId) => {
    window.location.hash = tab;
  }, []);

  const handleSpinEnd = useCallback((segment: WheelSegment) => {
    setCurrentSegment(segment);
    setGameState("result");
    setSpinCount((prev) => Math.max(0, prev - 1));
  }, []);

  const handleComplete = useCallback(() => {
    setGameState("fireworks");
  }, []);

  const handleCloseResult = useCallback(() => {
    setGameState("idle");
    setCurrentSegment(null);
  }, []);

  const handleFireworksFinish = useCallback(() => {
    setGameState("idle");
    setCurrentSegment(null);
  }, []);

  const handleStartSpin = useCallback(() => {
    if (isSpinning || spinCount <= 0) return;
    setGameState("spinning");
    // Gọi spin() trên LuckyWheel qua ref
    wheelRef.current?.spin();
  }, [isSpinning, spinCount]);

  return (
    <div className="relative mx-auto flex h-full min-h-screen w-full max-w-md flex-col justify-between overflow-hidden bg-transparent shadow-2xl">
      {/* === HOA RƠI BACKGROUND === */}
      <FallingPetals />

      {/* === DECORATIVE CLOUDS (Parallax) === */}
      <div className="absolute top-20 -left-12 w-48 opacity-20 pointer-events-none z-0">
        <svg viewBox="0 0 200 100" className="w-full h-auto">
          <ellipse cx="60" cy="60" rx="50" ry="30" fill="#F1FAEE" opacity="0.8" />
          <ellipse cx="100" cy="50" rx="60" ry="35" fill="#F1FAEE" opacity="0.6" />
          <ellipse cx="140" cy="60" rx="45" ry="28" fill="#F1FAEE" opacity="0.7" />
        </svg>
      </div>
      <div className="absolute top-40 -right-16 w-64 opacity-20 pointer-events-none z-0">
        <svg viewBox="0 0 250 120" className="w-full h-auto">
          <ellipse cx="80" cy="70" rx="55" ry="32" fill="#F1FAEE" opacity="0.7" />
          <ellipse cx="130" cy="55" rx="65" ry="38" fill="#F1FAEE" opacity="0.5" />
          <ellipse cx="180" cy="65" rx="50" ry="30" fill="#F1FAEE" opacity="0.6" />
        </svg>
      </div>

      {/* === HEADER === */}
      <TetHeader />

      {/* === TAB CONTENT === */}
      {activeTab === "home" && (
        <>
          {/* === MAIN CONTENT: The Wheel === */}
          <main className="relative z-10 flex flex-1 flex-col items-center justify-center py-4">
            {/* Vòng quay */}
            <LuckyWheel
              ref={wheelRef}
              segments={segments}
              onSpinEnd={handleSpinEnd}
              isSpinning={isSpinning}
              setIsSpinning={setIsSpinning}
            />

            {/* Game Title / Slogan */}
            <div className="relative z-10 text-center mb-2">
              <h1 className="font-display text-4xl font-extrabold text-lucky-gold drop-shadow-[2px_2px_0_rgba(29,53,87,1)] tracking-wide leading-tight">
                VÒNG QUAY
                <br />
                MAY MẮN
              </h1>
            </div>
          </main>

          {/* === BOTTOM ACTION AREA === */}
          <div className="relative z-30 mt-auto flex flex-col gap-4 px-6 pb-6 pt-2">
            {/* Nút QUAY NGAY */}
            <motion.button
              className="group relative w-full overflow-hidden rounded-full border-[3px] border-ink-blue bg-pop-teal py-4 shadow-hard transition-all active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSpinning || spinCount <= 0}
              onClick={handleStartSpin}
              whileTap={{ scale: 0.97 }}
            >
              {/* Button Glint */}
              <div className="absolute -left-10 top-0 h-full w-10 -skew-x-12 bg-white/30 blur-md transition-all duration-700 group-active:left-[120%]" />
              <div className="flex items-center justify-center gap-2">
                <span className="font-display text-2xl font-black uppercase text-ink-blue tracking-wide">
                  {isSpinning ? "ĐANG QUAY..." : "QUAY NGAY"}
                </span>
                <span
                  className="material-symbols-outlined text-ink-blue"
                  style={{
                    animation: isSpinning
                      ? "spin 1s linear infinite"
                      : "spin 3s linear infinite",
                  }}
                >
                  cached
                </span>
              </div>
            </motion.button>

            {/* Info text */}
            <div className="text-center">
              <p className="font-body text-sm font-bold text-white/90">
                Cơ hội trúng{" "}
                <span className="text-lucky-gold">lì xì đến 500k</span> mỗi ngày!
              </p>
            </div>
          </div>
        </>
      )}

      {activeTab === "config" && (
        <div className="relative z-10 flex-1 overflow-y-auto">
          <TuiLoc segments={segments} onUpdateSegments={setSegments} />
        </div>
      )}

      {activeTab === "leaderboard" && (
        <div className="relative z-10 flex-1 overflow-y-auto">
          <BangVang />
        </div>
      )}

      {/* === BOTTOM NAVIGATION BAR === */}
      <div className="sticky bottom-0 z-40 w-full border-t-[3px] border-ink-blue bg-paper-cream px-4 pb-4 pt-2 shadow-[0_-4px_0_rgba(29,53,87,0.1)] rounded-t-xl">
        <div className="flex justify-around gap-2">
          {/* Tab: Sân Đình */}
          <button
            onClick={() => switchTab("home")}
            className={`flex flex-1 flex-col items-center justify-end gap-1 rounded-xl p-1 transition-colors ${
              activeTab === "home" ? "text-ink-blue" : "text-ink-blue/60"
            }`}
          >
            <div
              className={`flex h-8 items-center justify-center rounded-full w-12 ${
                activeTab === "home"
                  ? "bg-pop-teal/20 border border-ink-blue text-ink-blue"
                  : ""
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={{
                  fontVariationSettings:
                    activeTab === "home" ? "'FILL' 1" : "'FILL' 0",
                }}
              >
                home
              </span>
            </div>
            <p className="font-display text-xs font-bold leading-normal">
              Sân Đình
            </p>
          </button>

          {/* Tab: Túi Lộc */}
          <button
            onClick={() => switchTab("config")}
            className={`flex flex-1 flex-col items-center justify-end gap-1 rounded-xl p-1 transition-colors ${
              activeTab === "config" ? "text-ink-blue" : "text-ink-blue/60"
            }`}
          >
            <div
              className={`flex h-8 items-center justify-center rounded-full w-12 ${
                activeTab === "config"
                  ? "bg-pop-teal/20 border border-ink-blue text-ink-blue"
                  : ""
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={{
                  fontVariationSettings:
                    activeTab === "config" ? "'FILL' 1" : "'FILL' 0",
                }}
              >
                account_balance_wallet
              </span>
            </div>
            <p className="font-display text-xs font-bold leading-normal">
              Túi Lộc
            </p>
          </button>

          {/* Tab: Bảng Vàng */}
          <button
            onClick={() => switchTab("leaderboard")}
            className={`flex flex-1 flex-col items-center justify-end gap-1 rounded-xl p-1 transition-colors ${
              activeTab === "leaderboard" ? "text-ink-blue" : "text-ink-blue/60"
            }`}
          >
            <div
              className={`flex h-8 items-center justify-center rounded-full w-12 ${
                activeTab === "leaderboard"
                  ? "bg-pop-teal/20 border border-ink-blue text-ink-blue"
                  : ""
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={{
                  fontVariationSettings:
                    activeTab === "leaderboard" ? "'FILL' 1" : "'FILL' 0",
                }}
              >
                leaderboard
              </span>
            </div>
            <p className="font-display text-xs font-bold leading-normal">
              Bảng Vàng
            </p>
          </button>
        </div>
      </div>

      {/* === POPUP KẾT QUẢ === */}
      <ResultPopup
        isOpen={gameState === "result"}
        segment={currentSegment}
        onComplete={handleComplete}
        onClose={handleCloseResult}
      />

      {/* === PHÁO HOA === */}
      <Fireworks
        isActive={gameState === "fireworks"}
        onFinish={handleFireworksFinish}
      />
    </div>
  );
}
