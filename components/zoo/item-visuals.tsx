/* Torn paper slip from the map */
export function MapTornSlip() {
  return (
    <div className="bg-[#f5f0e0] p-4 relative overflow-hidden" style={{ fontFamily: "serif" }}>
      {/* Torn top edge */}
      <svg
        className="absolute top-0 left-0 w-full"
        height="14"
        viewBox="0 0 340 14"
        preserveAspectRatio="none"
      >
        <path
          d="M0,14 L8,4 L18,11 L30,2 L42,10 L58,3 L70,9 L84,1 L96,8 L110,3 L124,12 L138,5 L152,11 L166,2 L180,9 L196,4 L210,13 L224,6 L238,11 L254,3 L270,10 L284,4 L298,12 L312,5 L326,9 L340,2 L340,14 Z"
          fill="#0a0f0a"
        />
      </svg>

      <div className="pt-6 pb-2">
        {/* Dashed border suggesting a cut edge */}
        <div className="border border-dashed border-gray-400/50 p-3 rounded">
          <p className="text-[11px] text-gray-500 mb-2 tracking-wide">
            ■■市動物園 緊急聯絡
          </p>
          <p className="text-[22px] font-mono text-gray-800 tracking-widest text-center">
            093-4721-008
          </p>
          <p className="text-[9px] text-gray-400 text-center mt-2">
            遇緊急情況請立即撥打
          </p>
        </div>

        {/* Handwritten note feel */}
        <div className="mt-3 text-[9px] text-gray-400 leading-relaxed">
          <p>持有此紙片者請握緊，離園前不得鬆手。</p>
          <p className="mt-1 text-gray-300/60 italic">
            — 動物園管理處
          </p>
        </div>
      </div>
    </div>
  );
}

/* Bottle of 兔子血 */
export function RabbitBloodBottle() {
  return (
    <div
      className="flex flex-col items-center justify-center py-8 bg-[#0a0505]"
      style={{ minHeight: 200 }}
    >
      <svg width="90" height="160" viewBox="0 0 90 160">
        {/* Bottle body */}
        <path
          d="M28,60 L22,70 Q18,80 18,100 L18,130 Q18,145 32,145 L58,145 Q72,145 72,130 L72,100 Q72,80 68,70 L62,60 Z"
          fill="#1a0505"
          stroke="#4a1010"
          strokeWidth="1.5"
        />
        {/* Liquid fill */}
        <path
          d="M20,105 Q20,80 24,73 L28,63 L62,63 L66,73 Q70,80 70,105 Z"
          fill="#8b0000"
          opacity="0.7"
        />
        {/* Liquid surface ripple */}
        <ellipse cx="45" cy="105" rx="25" ry="4" fill="#aa1111" opacity="0.5" />
        {/* Bottle neck */}
        <rect x="33" y="38" width="24" height="24" rx="3" fill="#1a0505" stroke="#4a1010" strokeWidth="1.5" />
        {/* Cap */}
        <rect x="30" y="30" width="30" height="12" rx="4" fill="#2a0808" stroke="#4a1010" strokeWidth="1.5" />
        {/* Label - torn white paper feel */}
        <rect x="22" y="82" width="46" height="38" rx="2" fill="#f5f0e0" opacity="0.9" />
        {/* Handwritten label text */}
        <text x="45" y="96" textAnchor="middle" fontSize="10" fill="#1a0505" fontFamily="serif" fontWeight="bold">
          兔子血
        </text>
        <line x1="26" y1="100" x2="64" y2="100" stroke="#8b0000" strokeWidth="0.5" opacity="0.4" />
        <text x="45" y="110" textAnchor="middle" fontSize="6" fill="#4a1010" fontFamily="serif">
          ■■市動物園
        </text>
        <text x="45" y="118" textAnchor="middle" fontSize="5" fill="#8b0000" fontFamily="serif">
          禁止購買
        </text>
        {/* Light reflection */}
        <path d="M28,75 Q30,72 33,74" stroke="white" strokeWidth="1" opacity="0.2" fill="none" />
      </svg>
      <p className="text-[10px] text-[#4a1010] mt-2 font-mono">只有手寫的三個字</p>
    </div>
  );
}

/* White rabbit plushie with red bead eyes */
export function RabbitPlushie() {
  return (
    <div className="flex flex-col items-center justify-center py-6 bg-[#0a0a12]" style={{ minHeight: 200 }}>
      <svg width="120" height="160" viewBox="0 0 120 160">
        {/* Shadow */}
        <ellipse cx="60" cy="152" rx="30" ry="5" fill="black" opacity="0.3" />

        {/* Left ear */}
        <ellipse cx="35" cy="42" rx="10" ry="28" fill="#e8e8e0" stroke="#c8c8c0" strokeWidth="1" />
        <ellipse cx="35" cy="42" rx="5" ry="20" fill="#f5b8bc" opacity="0.5" />
        {/* Right ear */}
        <ellipse cx="85" cy="42" rx="10" ry="28" fill="#e8e8e0" stroke="#c8c8c0" strokeWidth="1" />
        <ellipse cx="85" cy="42" rx="5" ry="20" fill="#f5b8bc" opacity="0.5" />

        {/* Body */}
        <ellipse cx="60" cy="118" rx="30" ry="34" fill="#e8e8e0" stroke="#c8c8c0" strokeWidth="1" />
        {/* Tummy */}
        <ellipse cx="60" cy="122" rx="18" ry="22" fill="#f0f0e8" opacity="0.6" />

        {/* Head */}
        <ellipse cx="60" cy="82" rx="26" ry="24" fill="#e8e8e0" stroke="#c8c8c0" strokeWidth="1" />

        {/* Eyes — red bead */}
        <circle cx="50" cy="78" r="4.5" fill="#8b0000" />
        <circle cx="70" cy="78" r="4.5" fill="#8b0000" />
        {/* Eye shine */}
        <circle cx="48.5" cy="76.5" r="1.2" fill="white" opacity="0.6" />
        <circle cx="68.5" cy="76.5" r="1.2" fill="white" opacity="0.6" />

        {/* Nose */}
        <ellipse cx="60" cy="86" rx="3" ry="2" fill="#f5b8bc" />
        {/* Mouth */}
        <path d="M57,88 Q60,91 63,88" stroke="#d08080" strokeWidth="0.8" fill="none" strokeLinecap="round" />

        {/* Small paws */}
        <ellipse cx="38" cy="140" rx="10" ry="6" fill="#e0e0d8" stroke="#c8c8c0" strokeWidth="0.8" />
        <ellipse cx="82" cy="140" rx="10" ry="6" fill="#e0e0d8" stroke="#c8c8c0" strokeWidth="0.8" />

        {/* Unsettling — tiny mouth curve suggests grin */}
        <path d="M53,90 Q60,95 67,90" stroke="#b06060" strokeWidth="0.5" fill="none" strokeLinecap="round" opacity="0.4" />
      </svg>
      <p className="text-[10px] text-[#556650] mt-1 italic">你感覺它的眼睛在看著你</p>
    </div>
  );
}

/* Golden lion plushie */
export function LionPlushie() {
  return (
    <div className="flex flex-col items-center justify-center py-6 bg-[#0a0a06]" style={{ minHeight: 200 }}>
      <svg width="120" height="155" viewBox="0 0 120 155">
        {/* Shadow */}
        <ellipse cx="60" cy="148" rx="28" ry="5" fill="black" opacity="0.35" />

        {/* Mane */}
        {Array.from({ length: 14 }).map((_, i) => (
          <ellipse
            key={i}
            cx={60 + Math.cos((i / 14) * Math.PI * 2) * 24}
            cy={78 + Math.sin((i / 14) * Math.PI * 2) * 22}
            rx="12"
            ry="9"
            fill="#c8860a"
            opacity="0.85"
            transform={`rotate(${(i / 14) * 360}, ${60 + Math.cos((i / 14) * Math.PI * 2) * 24}, ${78 + Math.sin((i / 14) * Math.PI * 2) * 22})`}
          />
        ))}

        {/* Body */}
        <ellipse cx="60" cy="118" rx="28" ry="32" fill="#d4a843" stroke="#b88a2a" strokeWidth="1" />
        {/* Tummy */}
        <ellipse cx="60" cy="122" rx="16" ry="20" fill="#e8c870" opacity="0.5" />

        {/* Head (on top of mane) */}
        <ellipse cx="60" cy="78" rx="22" ry="21" fill="#d4a843" stroke="#b88a2a" strokeWidth="1" />

        {/* Eyes — amber */}
        <circle cx="51" cy="74" r="4" fill="#8b5e00" />
        <circle cx="69" cy="74" r="4" fill="#8b5e00" />
        <circle cx="52" cy="73" r="1.5" fill="#f0b020" />
        <circle cx="70" cy="73" r="1.5" fill="#f0b020" />
        {/* pupils */}
        <ellipse cx="51.5" cy="74" rx="1.2" ry="2" fill="#1a0a00" />
        <ellipse cx="69.5" cy="74" rx="1.2" ry="2" fill="#1a0a00" />
        {/* eye shine */}
        <circle cx="50.5" cy="72.5" r="0.8" fill="white" opacity="0.7" />
        <circle cx="68.5" cy="72.5" r="0.8" fill="white" opacity="0.7" />

        {/* Nose */}
        <path d="M57,82 L63,82 L60,86 Z" fill="#c47820" />
        {/* Mouth */}
        <path d="M56,86 Q60,91 64,86" stroke="#a06010" strokeWidth="0.8" fill="none" strokeLinecap="round" />

        {/* Whisker dots */}
        {[44, 48, 52, 68, 72, 76].map((x, i) => (
          <circle key={i} cx={x} cy={83} r="0.8" fill="#806030" opacity="0.5" />
        ))}

        {/* Paws */}
        <ellipse cx="40" cy="138" rx="10" ry="6" fill="#c8982a" stroke="#b08020" strokeWidth="0.8" />
        <ellipse cx="80" cy="138" rx="10" ry="6" fill="#c8982a" stroke="#b08020" strokeWidth="0.8" />

        {/* Tail tip */}
        <path d="M85,115 Q98,110 95,122 Q92,130 85,125" fill="#c8860a" stroke="#b07010" strokeWidth="0.8" />
      </svg>
      <p className="text-[10px] text-[#b8880a]/80 mt-1 italic">「牠們是真正的守護者。」</p>
    </div>
  );
}

/* Chaotic handwritten note — 神秘紙條 */
export function MysteryNote() {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        background: "#f2edd8",
        fontFamily: "serif",
        minHeight: 280,
      }}
    >
      {/* Paper texture lines */}
      {Array.from({ length: 14 }).map((_, i) => (
        <div
          key={i}
          className="absolute left-0 right-0 border-b border-blue-200/30"
          style={{ top: `${24 + i * 18}px` }}
        />
      ))}
      {/* Left margin line */}
      <div className="absolute left-8 top-0 bottom-0 border-l-2 border-red-300/40" />

      {/* Margin scrawls */}
      <div className="absolute left-1 top-4 flex flex-col gap-3">
        {["好害怕", "全亂了", "要相信", "不要信", "出不去", "必須記"].map((t, i) => (
          <span
            key={i}
            className="text-[7px] text-red-800/70"
            style={{ transform: `rotate(${(i % 2 === 0 ? -8 : 5) + (i * 2)}deg)`, display: "block", lineHeight: 1 }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Main content */}
      <div className="pl-10 pr-3 pt-3 pb-4 relative">
        {/* Title */}
        <p
          className="text-[12px] text-gray-900 font-bold mb-2 leading-tight"
          style={{ textDecoration: "underline", textDecorationStyle: "double" }}
        >
          不這麼做的話絕對出不去了
        </p>

        <div className="space-y-2 text-[9px] text-gray-800 leading-relaxed">
          <p>猿猴和白獅子能看見「它」</p>
          <p>水母和兔子能安慰「它」</p>
          <p style={{ textDecoration: "line-through", color: "#888" }}>
            大象和山羊是「它」的玩偶（？）
          </p>
          <p>
            前四頭白獅子是猿猴，第五頭是山羊，<br />
            兔子是大象，{" "}
            <span className="font-bold text-red-800">藍色是黑色</span>
          </p>
          <p className="text-[8px] text-gray-500 italic pl-2">
            — 穿藍色的……和黑色的……是一樣的？？
          </p>
          <p
            className="text-red-900 font-semibold"
            style={{ letterSpacing: "0.05em" }}
          >
            和猿猴站在一起不會被發現
          </p>
          <div className="border-t border-gray-400/40 pt-1.5 mt-1.5">
            <p>人類是兩隻眼睛的，橫著排列</p>
            <p className="text-[8px] text-gray-500">其餘的都不是人類</p>
          </div>
          <p className="text-red-900 font-bold text-[10px] mt-1">
            時刻記住自己是人類，不是動物
          </p>
        </div>

        {/* Random scrawl in corner */}
        <p
          className="absolute bottom-3 right-3 text-[7px] text-gray-400 italic"
          style={{ transform: "rotate(-12deg)" }}
        >
          感謝水母和大象
        </p>
      </div>
    </div>
  );
}

/* Mineral Water Bottle */
export function MineralWater() {
  return (
    <div className="flex flex-col items-center justify-center py-8 bg-[#eef4f8]" style={{ minHeight: 200 }}>
      {/* Bottle Visual */}
      <svg width="80" height="150" viewBox="0 0 80 150">
        <defs>
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a3d5ff" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#cceeff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#a3d5ff" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Bottle Body */}
        <path
          d="M20,50 L20,135 Q20,145 30,145 L50,145 Q60,145 60,135 L60,50 Q60,40 55,30 L50,20 L30,20 L25,30 Q20,40 20,50 Z"
          fill="url(#waterGrad)"
          stroke="#88ccff"
          strokeWidth="1"
        />

        {/* Water Level */}
        <path
          d="M21,55 Q40,60 59,55 L59,135 Q59,144 50,144 L30,144 Q21,144 21,135 Z"
          fill="#4da6ff"
          opacity="0.3"
        />

        {/* Cap */}
        <rect x="28" y="12" width="24" height="8" rx="1" fill="#0066cc" />
        <rect x="28" y="20" width="24" height="2" fill="#004c99" />

        {/* Label */}
        <rect x="21" y="70" width="38" height="30" fill="#f0fbff" opacity="0.9" />
        <text x="40" y="85" textAnchor="middle" fontSize="8" fill="#0055aa" fontFamily="sans-serif" fontWeight="bold">PURE</text>
        <text x="40" y="95" textAnchor="middle" fontSize="6" fill="#0055aa" fontFamily="sans-serif">WATER</text>

        {/* Reflections */}
        <path d="M25,50 V130" stroke="white" strokeWidth="2" opacity="0.4" strokeLinecap="round" />
        <path d="M55,50 V130" stroke="white" strokeWidth="1" opacity="0.2" strokeLinecap="round" />
      </svg>
      <p className="text-[10px] text-blue-900/60 mt-2 font-mono">普通的礦泉水</p>
    </div>
  );
}

/* Black Uniform */
export function BlackUniform() {
  return (
    <div className="flex flex-col items-center justify-center py-6 bg-[#1a1a1a]" style={{ minHeight: 200 }}>
      {/* Uniform Visual */}
      <svg width="140" height="150" viewBox="0 0 140 150">
        <defs>
          <filter id="fabricNoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
                <feFuncR type="linear" slope="0.1" intercept="0" />
                <feFuncG type="linear" slope="0.1" intercept="0" />
                <feFuncB type="linear" slope="0.1" intercept="0" />
            </feComponentTransfer>
          </filter>
        </defs>
        
        {/* Jacket Shape */}
        <path
          d="M30,40 L50,25 Q70,20 90,25 L110,40 L105,140 H35 Z"
          fill="#0a0a0a"
          stroke="#2a2a2a"
          strokeWidth="1"
        />
        
        {/* Fabric Texture Highlight */}
        <rect x="35" y="40" width="70" height="100" fill="url(#fabricNoise)" opacity="0.3" />

        {/* Collar/Neck */}
        <path d="M50,25 L70,45 L90,25 L70,20 Z" fill="#151515" />

        {/* Center Zipper */}
        <line x1="70" y1="45" x2="70" y2="140" stroke="#222" strokeWidth="1" />

        {/* Pockets */}
        <rect x="40" y="60" width="15" height="18" fill="#111" stroke="#222" strokeWidth="0.5" />
        <rect x="85" y="60" width="15" height="18" fill="#111" stroke="#222" strokeWidth="0.5" />

        {/* Logo/Badge */}
        <circle cx="92" cy="50" r="3" fill="#1a1a1a" stroke="#333" strokeWidth="0.5" />
        
        {/* Shoulders */}
        <path d="M30,40 Q40,30 50,25" stroke="#111" strokeWidth="1" fill="none" />
        <path d="M110,40 Q100,30 90,25" stroke="#111" strokeWidth="1" fill="none" />
      </svg>
      <p className="text-[10px] text-gray-500 mt-2 font-mono">它吸收了所有的光線</p>
    </div>
  );
}
