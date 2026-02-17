"use client";

import { useState } from "react";
import { WheelSegment } from "@/data/wheelData";

/**
 * Danh sách icon Material Symbols có sẵn cho user chọn
 */
const AVAILABLE_ICONS = [
  { icon: "payments", label: "Tiền" },
  { icon: "redeem", label: "Quà" },
  { icon: "stars", label: "Sao" },
  { icon: "sentiment_very_satisfied", label: "Cười" },
  { icon: "local_florist", label: "Hoa" },
  { icon: "favorite", label: "Tim" },
  { icon: "bolt", label: "Sét" },
  { icon: "diamond", label: "Kim cương" },
  { icon: "emoji_events", label: "Cúp" },
  { icon: "rocket_launch", label: "Tên lửa" },
  { icon: "celebration", label: "Lễ hội" },
  { icon: "savings", label: "Heo đất" },
];

interface TuiLocProps {
  segments: WheelSegment[];
  onUpdateSegments: (segments: WheelSegment[]) => void;
}

/**
 * Trang Túi Lộc – Cấu hình vòng quay
 * Neo-Folk style: paper-cream cards, ink-blue borders, hard shadows
 * Cho phép:
 * - Sửa số tiền + thử thách từng ô
 * - Đổi icon
 * - Thêm / xóa ô (tối đa 10, tối thiểu 4)
 */
export default function TuiLoc({ segments, onUpdateSegments }: TuiLocProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editAmount, setEditAmount] = useState("");
  const [editChallenge, setEditChallenge] = useState("");
  const [editIcon, setEditIcon] = useState("");
  const [showIconPicker, setShowIconPicker] = useState(false);

  const startEdit = (seg: WheelSegment) => {
    setEditingId(seg.id);
    setEditAmount(seg.amount);
    setEditChallenge(seg.challenge);
    setEditIcon(seg.icon);
    setShowIconPicker(false);
  };

  const saveEdit = () => {
    if (editingId === null) return;
    const updated = segments.map((seg) =>
      seg.id === editingId
        ? { ...seg, amount: editAmount, challenge: editChallenge, icon: editIcon }
        : seg
    );
    onUpdateSegments(updated);
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setShowIconPicker(false);
  };

  const addSegment = () => {
    if (segments.length >= 10) return;
    const maxId = Math.max(...segments.map((s) => s.id), 0);
    const isGold = segments.length % 2 === 0;
    const newSeg: WheelSegment = {
      id: maxId + 1,
      amount: "10.000đ",
      challenge: "Thử thách mới! 🎯",
      color: isGold ? "#FFD166" : "#F1FAEE",
      textColor: "#1D3557",
      emoji: "🎁",
      icon: "redeem",
    };
    onUpdateSegments([...segments, newSeg]);
  };

  const removeSegment = (id: number) => {
    if (segments.length <= 4) return;
    onUpdateSegments(segments.filter((s) => s.id !== id));
  };

  return (
    <div className="flex flex-col gap-4 px-4 py-6 pb-8">
      {/* Tiêu đề */}
      <div className="text-center mb-2">
        <h3 className="font-display text-3xl font-extrabold text-lucky-gold drop-shadow-[2px_2px_0_rgba(29,53,87,1)] tracking-wide">
          🧧 Túi Lộc
        </h3>
        {/* <p className="font-body text-sm text-white/80 mt-1">
          Cấu hình các ô trên vòng quay
        </p> */}
      </div>

      {/* Thống kê */}
      {/* <div className="flex gap-3 justify-center">
        <div className="flex items-center gap-2 rounded-full border-2 border-ink-blue bg-paper-cream px-4 py-1.5 shadow-hard-sm">
          <span className="material-symbols-outlined text-pop-teal text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
            donut_large
          </span>
          <span className="font-numbers text-lg text-ink-blue">{segments.length}</span>
          <span className="font-bold text-xs text-ink-blue/70">ô</span>
        </div>
      </div> */}

      {/* Danh sách ô */}
      <div className="flex flex-col gap-3">
        {segments.map((seg, index) => (
          <div key={seg.id}>
            {editingId === seg.id ? (
              /* === FORM EDIT === */
              <div className="bg-paper-cream border-[3px] border-ink-blue rounded-2xl shadow-hard p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-lucky-gold/30 border-2 border-ink-blue flex items-center justify-center font-numbers text-sm text-ink-blue">
                    {index + 1}
                  </div>
                  <span className="font-display font-bold text-ink-blue text-sm uppercase tracking-wide">
                    Chỉnh sửa ô
                  </span>
                </div>

                {/* Số tiền */}
                <div className="mb-3">
                  <label className="font-display text-xs font-bold text-ink-blue/70 uppercase tracking-wide mb-1 block">
                    💰 Phần thưởng
                  </label>
                  <input
                    type="text"
                    value={editAmount}
                    onChange={(e) => setEditAmount(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-ink-blue bg-white font-numbers text-lg text-ink-blue focus:outline-none focus:ring-2 focus:ring-pop-teal shadow-hard-sm"
                    placeholder="VD: 50.000đ"
                  />
                </div>

                {/* Thử thách */}
                <div className="mb-3">
                  <label className="font-display text-xs font-bold text-ink-blue/70 uppercase tracking-wide mb-1 block">
                    🎯 Thử thách
                  </label>
                  <input
                    type="text"
                    value={editChallenge}
                    onChange={(e) => setEditChallenge(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-ink-blue bg-white font-body text-ink-blue focus:outline-none focus:ring-2 focus:ring-pop-teal shadow-hard-sm"
                    placeholder="VD: Hít đất 10 cái 💪"
                  />
                </div>

                {/* Icon Picker */}
                <div className="mb-4">
                  <label className="font-display text-xs font-bold text-ink-blue/70 uppercase tracking-wide mb-1 block">
                    🎨 Biểu tượng
                  </label>
                  <button
                    onClick={() => setShowIconPicker(!showIconPicker)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl border-2 border-ink-blue bg-white shadow-hard-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                  >
                    <span className="material-symbols-outlined text-2xl text-ink-blue">
                      {editIcon}
                    </span>
                    <span className="font-body text-sm text-ink-blue/70">Đổi icon</span>
                    <span className="material-symbols-outlined text-sm text-ink-blue/50">
                      {showIconPicker ? "expand_less" : "expand_more"}
                    </span>
                  </button>

                  {showIconPicker && (
                    <div className="mt-2 grid grid-cols-4 gap-2 p-3 rounded-xl border-2 border-ink-blue bg-lucky-gold/10">
                      {AVAILABLE_ICONS.map((item) => (
                        <button
                          key={item.icon}
                          onClick={() => {
                            setEditIcon(item.icon);
                            setShowIconPicker(false);
                          }}
                          className={`flex flex-col items-center gap-0.5 p-2 rounded-lg border-2 transition-all active:scale-95 ${
                            editIcon === item.icon
                              ? "border-pop-teal bg-pop-teal/20 shadow-hard-sm"
                              : "border-transparent bg-white/50"
                          }`}
                        >
                          <span className="material-symbols-outlined text-xl text-ink-blue">
                            {item.icon}
                          </span>
                          <span className="text-[10px] font-bold text-ink-blue/60">
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Nút Lưu / Hủy */}
                <div className="flex gap-2">
                  <button
                    onClick={saveEdit}
                    className="group relative flex-1"
                  >
                    <div className="absolute inset-0 bg-ink-blue rounded-full translate-y-0.5 translate-x-0.5 group-active:translate-y-0 group-active:translate-x-0 transition-transform" />
                    <div className="relative flex items-center justify-center py-2.5 bg-pop-teal border-2 border-ink-blue rounded-full font-display font-bold text-sm text-ink-blue uppercase tracking-wide group-active:translate-y-0.5 group-active:translate-x-0.5 transition-transform">
                      <span className="material-symbols-outlined text-sm mr-1">check</span>
                      Lưu
                    </div>
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="group relative flex-1"
                  >
                    <div className="absolute inset-0 bg-ink-blue rounded-full translate-y-0.5 translate-x-0.5 group-active:translate-y-0 group-active:translate-x-0 transition-transform" />
                    <div className="relative flex items-center justify-center py-2.5 bg-paper-cream border-2 border-ink-blue rounded-full font-display font-bold text-sm text-ink-blue/70 uppercase tracking-wide group-active:translate-y-0.5 group-active:translate-x-0.5 transition-transform">
                      <span className="material-symbols-outlined text-sm mr-1">close</span>
                      Hủy
                    </div>
                  </button>
                </div>
              </div>
            ) : (
              /* === CARD HIỂN THỊ === */
              <div
                className={`flex items-center gap-3 p-3 rounded-2xl border-[3px] border-ink-blue shadow-hard-sm transition-all ${
                  index % 2 === 0 ? "bg-lucky-gold/30" : "bg-paper-cream"
                }`}
              >
                {/* Số thứ tự */}
                <div className="w-8 h-8 rounded-full bg-ink-blue flex items-center justify-center font-numbers text-sm text-paper-cream shrink-0">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="w-10 h-10 rounded-xl border-2 border-ink-blue bg-white/60 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl text-ink-blue">
                    {seg.icon}
                  </span>
                </div>

                {/* Nội dung */}
                <div className="flex-1 min-w-0">
                  <p className="font-numbers text-base text-ink-blue leading-tight truncate">
                    {seg.amount}
                  </p>
                  <p className="font-body text-xs text-ink-blue/60 leading-tight truncate">
                    {seg.challenge}
                  </p>
                </div>

                {/* Nút hành động */}
                <div className="flex gap-1 shrink-0">
                  <button
                    onClick={() => startEdit(seg)}
                    className="w-9 h-9 rounded-lg border-2 border-ink-blue bg-pop-teal/20 flex items-center justify-center active:bg-pop-teal/40 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-lg text-ink-blue">edit</span>
                  </button>
                  {segments.length > 4 && (
                    <button
                      onClick={() => removeSegment(seg.id)}
                      className="w-9 h-9 rounded-lg border-2 border-ink-blue bg-tet-red/10 flex items-center justify-center active:bg-tet-red/30 active:scale-95 transition-all"
                    >
                      <span className="material-symbols-outlined text-lg text-tet-red">delete</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Nút thêm ô */}
      {segments.length < 10 && (
        <button
          onClick={addSegment}
          className="group relative w-full mt-2"
        >
          <div className="absolute inset-0 bg-ink-blue rounded-2xl translate-y-1 translate-x-1 group-active:translate-y-0 group-active:translate-x-0 transition-transform" />
          <div className="relative flex items-center justify-center gap-2 py-3 bg-lucky-gold/30 border-[3px] border-ink-blue rounded-2xl font-display font-bold text-ink-blue uppercase tracking-wide group-active:translate-y-1 group-active:translate-x-1 transition-transform">
            <span className="material-symbols-outlined">add_circle</span>
            Thêm ô mới
          </div>
        </button>
      )}

      {/* Ghi chú */}
      {/* <div className="text-center mt-2 px-4">
        <p className="font-body text-xs text-white/60 leading-relaxed">
          💡 Tối thiểu 4 ô, tối đa 10 ô. Vòng quay sẽ tự động cập nhật.
        </p>
      </div> */}
    </div>
  );
}
