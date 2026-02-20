"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/zoo/game-context";
import ZooMap from "./zoo-map";
import { 
  MapTornSlip, 
  RabbitBloodBottle, 
  RabbitPlushie, 
  LionPlushie, 
  MysteryNote,
  MineralWater,
  BlackUniform
} from "./item-visuals";
import { useEffect, useState } from "react";

interface ItemDetail {
  icon: string;
  name: string;
  description: string;
  flavor?: string;
  component?: React.ReactNode;
  type?: "map" | "consumable" | "key" | "clue";
}

function useItemDetail(item: string): ItemDetail {
  const { state } = useGame();

  switch (item) {
    case "園區地圖":
      return {
        icon: "🗺️",
        name: "園區地圖",
        type: "map",
        description: "動物園發放的園區地圖。背面印有遊客守則，正面標注各區域位置。地圖下方有一條虛線。",
        component: <ZooMap visitedAreas={state.visitedAreas} currentLocation={state.location} />,
      };
    case "地圖撕下的紙片":
      return {
        icon: "📄",
        name: "地圖撕下的紙片",
        type: "clue",
        description: "沿虛線從地圖撕下的一小片紙。握在手中總讓你感到一絲莫名的安心。",
        flavor: "不要鬆手。",
        component: <MapTornSlip />,
      };
    case "礦泉水":
      return {
        icon: "💧",
        name: "礦泉水",
        type: "consumable",
        description: "從飲料店買的礦泉水。普通的礦泉水。",
        flavor: "至少不是兔子血。",
        component: <MineralWater />,
      };
    case "兔子血":
      return {
        icon: "🩸",
        name: "兔子血",
        type: "consumable",
        description: "一瓶標注著「兔子血」的紅色液體，從飲料店貨架上取得。守則明確說明不應購買它。",
        flavor: "你為什麼買了它？",
        component: <RabbitBloodBottle />,
      };
    case "獅子玩偶":
      return {
        icon: "🦁",
        name: "獅子玩偶",
        type: "key",
        description: "禮品店的白獅子玩偶。做工精細，眼睛是閃亮的琥珀色。",
        flavor: "「牠們是真正的守護者。」",
        component: <LionPlushie />,
      };
    case "兔子玩偶":
      return {
        icon: "🐰",
        name: "兔子玩偶",
        type: "key",
        description: "一隻兔子玩偶。守則說十八歲以上不應購買它，且應在一個月內丟棄。",
        flavor: "你感覺它的眼睛在看著你。",
        component: <RabbitPlushie />,
      };
    case "黑色工作服":
      return {
        icon: "🥷",
        name: "黑色工作服",
        type: "key",
        description: "海洋館入口領取的黑色制服。穿上之後，你感覺某些東西開始注意到你的存在。",
        flavor: "你現在是什麼顏色的工作服？",
        component: <BlackUniform />,
      };
    case "神秘紙條":
      return {
        icon: "📜",
        name: "神秘紙條",
        type: "clue",
        description: "在某處獲得的神秘紙條。上面潦草地寫滿了關於這座動物園的資訊，真假難辨。",
        flavor: "「全亂了。但必須記下來。」",
        component: <MysteryNote />,
      };
    default:
      return {
        icon: "📦",
        name: item,
        description: item,
      };
  }
}

interface Props {
  item: string;
  onClose: () => void;
}

export default function ItemModal({ item, onClose }: Props) {
  const detail = useItemDetail(item);
  const [isRotating, setIsRotating] = useState(false);

  // Keyboard escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 w-full max-w-4xl bg-[#1a1a1a] border border-[#333] 
                     rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[80vh] md:h-[600px]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-gray-400 hover:text-white 
                       bg-black/50 hover:bg-black/80 rounded-full p-2 transition-all"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Left Side: Visual Viewer */}
          <div className="w-full md:w-3/5 bg-[#0f0f10] relative flex items-center justify-center overflow-hidden group">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-purple-900/10 pointer-events-none" />
            
            {/* Grid Pattern */}
            <div 
              className="absolute inset-0 opacity-[0.03]" 
              style={{ 
                backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', 
                backgroundSize: '40px 40px' 
              }} 
            />

            {/* Item Component Container */}
            <motion.div 
               className="relative z-10 w-full h-full flex items-center justify-center p-8"
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.2, duration: 0.5 }}
            >
              {detail.component ? (
                <div className="w-full max-w-md shadow-2xl">
                    {detail.component}
                </div>
              ) : (
                <div className="text-6xl grayscale opacity-50">{detail.icon}</div>
              )}
            </motion.div>

            {/* "Inspect" label */}
            <div className="absolute bottom-4 left-4 text-[10px] text-gray-500 font-mono tracking-widest uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500/50 animate-pulse" />
              Viewing Object: {detail.type || "Unknown"}
            </div>
          </div>

          {/* Right Side: Details Panel */}
          <div className="w-full md:w-2/5 bg-[#141414] flex flex-col border-l border-[#333]">
            {/* Header */}
            <div className="p-6 border-b border-[#2a2a2a]">
              <div className="text-xs font-mono text-gray-500 mb-2 uppercase tracking-wider">
               Item Details
              </div>
              <h2 className="text-2xl font-bold text-gray-100 tracking-tight font-serif">
                {detail.name}
              </h2>
            </div>
            
            {/* Scrollable Description */}
            <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
              <p className="text-gray-300 leading-relaxed text-sm md:text-base font-light tracking-wide">
                {detail.description}
              </p>
              
              <div className="mt-8 space-y-4">
                 {/* Flavor Text Box */}
                {detail.flavor && (
                  <div className="bg-[#0a0a0a] p-4 border border-[#222] rounded relative">
                    <span className="absolute -top-2 left-3 bg-[#141414] px-1 text-[10px] text-gray-500">
                       THOUGHTS
                    </span>
                    <p className="text-gray-400 text-sm italic font-serif">
                      {detail.flavor}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 bg-[#111] border-t border-[#222] flex justify-end gap-3">
               {/* Could add action buttons here later like "Use" or "Discard" */}
               <button 
                onClick={onClose}
                className="px-4 py-2 bg-[#222] hover:bg-[#333] text-gray-300 text-sm rounded transition-colors"
              >
                Put Away
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
