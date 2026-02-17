// Dữ liệu các ô trên vòng quay - Neo-Folk style
export interface WheelSegment {
  id: number;
  amount: string;
  challenge: string;
  color: string;
  textColor: string;
  emoji: string;
  icon: string; // Material Symbols icon name
}

export const SEGMENTS: WheelSegment[] = [
  {
    id: 1,
    amount: "20.000đ",
    challenge: "Hít đất 10 cái 💪",
    color: "#FFD166", // lucky-gold
    textColor: "#1D3557",
    emoji: "💰",
    icon: "payments",
  },
  {
    id: 2,
    amount: "50.000đ",
    challenge: "Hát 1 bài nhạc Tết 🎤",
    color: "#F1FAEE", // paper-cream
    textColor: "#1D3557",
    emoji: "🧧",
    icon: "redeem",
  },
  {
    id: 3,
    amount: "10.000đ",
    challenge: "Nhảy lò cò 1 vòng 🦘",
    color: "#FFD166",
    textColor: "#1D3557",
    emoji: "🎊",
    icon: "stars",
  },
  {
    id: 4,
    amount: "100.000đ",
    challenge: "Nói lời chúc Tết cho 3 người 🗣️",
    color: "#F1FAEE",
    textColor: "#1D3557",
    emoji: "🐴",
    icon: "sentiment_very_satisfied",
  },
  {
    id: 5,
    amount: "Chúc may mắn!",
    challenge: "Quay lại lần nữa nhé! 🍀",
    color: "#FFD166",
    textColor: "#1D3557",
    emoji: "🍀",
    icon: "payments",
  },
  {
    id: 6,
    amount: "30.000đ",
    challenge: "Trả lời câu đố Tết 🧠",
    color: "#F1FAEE",
    textColor: "#1D3557",
    emoji: "🎉",
    icon: "redeem",
  },
  {
    id: 7,
    amount: "200.000đ",
    challenge: "Làm 20 cái squat 🏋️",
    color: "#FFD166",
    textColor: "#1D3557",
    emoji: "💎",
    icon: "stars",
  },
  {
    id: 8,
    amount: "50.000đ",
    challenge: "Kể tên 5 món ăn Tết 🍜",
    color: "#F1FAEE",
    textColor: "#1D3557",
    emoji: "🎆",
    icon: "sentiment_very_satisfied",
  },
];

// Câu chúc Tết ngẫu nhiên
export const TET_WISHES = [
  "Chúc mừng năm mới Bính Ngọ 2026! 🐴",
  "Năm Ngựa phi nước đại, tài lộc đầy nhà! 🏇",
  "Mã đáo thành công, vạn sự như ý! 🐎",
  "Ngựa phi vạn dặm, tài lộc dồi dào! 💰",
  "An khang thịnh vượng, phúc lộc đầy nhà! 🧧",
  "Năm mới vạn sự hanh thông! ✨",
  "Tấn tài tấn lộc, sức khỏe dồi dào! 🎊",
  "Xuân sang rực rỡ, phúc tràn đầy! 🌸",
];
