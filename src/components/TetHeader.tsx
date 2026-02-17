"use client";

import { motion } from "framer-motion";

/**
 * Header Neo-Folk: User pill + Token counter pill
 * Giống y hệt design HTML gốc
 */
export default function TetHeader() {
  return (
    <motion.header
      className="relative z-20 flex items-center justify-between px-4 pt-6 pb-2"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* User Pill
      <div className="flex items-center gap-2 rounded-full border-2 border-ink-blue bg-paper-cream pl-1 pr-4 py-1 shadow-hard-sm">
        <div className="h-8 w-8 overflow-hidden rounded-full border border-ink-blue bg-lucky-gold flex items-center justify-center">
          <span
            className="material-symbols-outlined text-ink-blue text-lg"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            face
          </span>
        </div>
        <span className="font-display font-bold text-sm text-ink-blue truncate max-w-[80px]">
          Minh An
        </span>
      </div> */}

      {/* Token Counter Pill */}
      {/* <div className="flex items-center gap-2 rounded-full border-2 border-ink-blue bg-paper-cream px-3 py-1 shadow-hard-sm">
        <span
          className="material-symbols-outlined text-lucky-gold drop-shadow-sm"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          confirmation_number
        </span>
        <span className="font-numbers text-lg text-ink-blue pt-1">5</span>
        <span className="font-bold text-xs uppercase text-ink-blue/70">
          Lượt
        </span>
      </div> */}
    </motion.header>
  );
}
