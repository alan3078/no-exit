"use client";

import { Location } from "@/lib/zoo/types";

interface Props {
  visitedAreas: Location[];
  currentLocation: Location;
}

interface MapNode {
  id: Location;
  label: string;
  icon: string;
  x: number; // percentage 0-100
  y: number;
  secret?: boolean;
}

interface MapEdge {
  from: Location;
  to: Location;
}

const NODES: MapNode[] = [
  { id: "entrance",   label: "入口",     icon: "🏛️", x: 50, y: 87 },
  { id: "hub",        label: "廣場",     icon: "🌳", x: 50, y: 63 },
  { id: "drink_shop", label: "飲料店",   icon: "🥤", x: 28, y: 72 },
  { id: "gift_shop",  label: "禮品店",   icon: "🎁", x: 72, y: 72 },
  { id: "rabbit",     label: "兔子園",   icon: "🐰", x: 78, y: 48 },
  { id: "ape",        label: "猿類園",   icon: "🐵", x: 22, y: 48 },
  { id: "elephant",   label: "大象園",   icon: "🐘", x: 25, y: 24 },
  { id: "lion",       label: "獅子園",   icon: "🦁", x: 75, y: 24 },
  { id: "office",     label: "園長辦公室", icon: "🏢", x: 50, y: 13, secret: true },
  { id: "aquarium",   label: "海洋館",   icon: "🐋", x: 8,  y: 35, secret: true },
  { id: "path",       label: "步道",     icon: "🚶", x: 50, y: 48 },
];

const EDGES: MapEdge[] = [
  { from: "entrance",   to: "hub" },
  { from: "hub",        to: "drink_shop" },
  { from: "hub",        to: "gift_shop" },
  { from: "hub",        to: "path" },
  { from: "path",       to: "rabbit" },
  { from: "path",       to: "ape" },
  { from: "path",       to: "elephant" },
  { from: "path",       to: "lion" },
  { from: "ape",        to: "elephant" },
  { from: "rabbit",     to: "lion" },
  { from: "elephant",   to: "office" },
  { from: "lion",       to: "office" },
  { from: "ape",        to: "aquarium" },
];

const W = 340;
const H = 280;

function px(pct: number, total: number) {
  return (pct / 100) * total;
}

export default function ZooMap({ visitedAreas, currentLocation }: Props) {
  const visited = new Set<string>(visitedAreas);
  const isSecret = (n: MapNode) =>
    n.secret && !visited.has(n.id) && currentLocation !== n.id;

  return (
    <div className="bg-[#060e06] p-3">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        style={{ display: "block" }}
        aria-label="動物園地圖"
      >
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1a2a1a" strokeWidth="0.5" />
          </pattern>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect width={W} height={H} fill="url(#grid)" />

        {/* Border */}
        <rect
          x="4" y="4" width={W - 8} height={H - 8}
          fill="none" stroke="#2a3a2a" strokeWidth="1" rx="4"
          strokeDasharray="6 3"
        />

        {/* Title */}
        <text x={W / 2} y="14" textAnchor="middle" fontSize="8" fill="#556650" fontFamily="serif">
          ■■市動物園 園區地圖
        </text>

        {/* Dashed tear-off line at bottom */}
        <line x1="8" y1={H - 18} x2={W - 8} y2={H - 18}
          stroke="#3a5a3a" strokeWidth="0.8" strokeDasharray="4 3" />
        <text x={W / 2} y={H - 9} textAnchor="middle" fontSize="6" fill="#3a5a3a" fontFamily="serif">
          ✂ 沿虛線撕下 ✂
        </text>

        {/* Edges */}
        {EDGES.map((edge) => {
          const a = NODES.find((n) => n.id === edge.from)!;
          const b = NODES.find((n) => n.id === edge.to)!;
          const aVisited = visited.has(a.id) || currentLocation === a.id;
          const bVisited = visited.has(b.id) || currentLocation === b.id;
          const bothSecret = a.secret && b.secret && !aVisited && !bVisited;
          return (
            <line
              key={`${edge.from}-${edge.to}`}
              x1={px(a.x, W)}
              y1={px(a.y, H)}
              x2={px(b.x, W)}
              y2={px(b.y, H)}
              stroke={bothSecret ? "#1a2a1a" : aVisited || bVisited ? "#3a6a3a" : "#2a3a2a"}
              strokeWidth={aVisited && bVisited ? 1.2 : 0.8}
              strokeDasharray={bothSecret ? "3 3" : undefined}
              opacity={bothSecret ? 0.4 : 1}
            />
          );
        })}

        {/* Nodes */}
        {NODES.map((node) => {
          const cx = px(node.x, W);
          const cy = px(node.y, H);
          const isVisited = visited.has(node.id);
          const isCurrent = currentLocation === node.id;
          const secret = isSecret(node);
          const radius = node.id === "hub" ? 9 : 7;

          return (
            <g key={node.id} opacity={secret ? 0.25 : 1}>
              {/* Pulse ring for current location */}
              {isCurrent && (
                <circle
                  cx={cx} cy={cy} r={radius + 5}
                  fill="none" stroke="#5a8a5a" strokeWidth="1"
                  opacity="0.5"
                >
                  <animate attributeName="r" values={`${radius + 3};${radius + 8};${radius + 3}`} dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
                </circle>
              )}

              {/* Node circle */}
              <circle
                cx={cx} cy={cy} r={radius}
                fill={isCurrent ? "#1a3a1a" : isVisited ? "#0d200d" : "#0a150a"}
                stroke={isCurrent ? "#5a8a5a" : isVisited ? "#3a6a3a" : "#2a3a2a"}
                strokeWidth={isCurrent ? 1.5 : 1}
                filter={isCurrent ? "url(#glow)" : undefined}
              />

              {/* Icon text */}
              <text
                x={cx} y={cy + 3.5}
                textAnchor="middle"
                fontSize={node.id === "hub" ? "9" : "7"}
              >
                {secret ? "❓" : node.icon}
              </text>

              {/* Label */}
              <text
                x={cx}
                y={cy + radius + 8}
                textAnchor="middle"
                fontSize="5.5"
                fill={isCurrent ? "#5a8a5a" : isVisited ? "#4a7a4a" : "#3a4a3a"}
                fontFamily="serif"
              >
                {secret ? "???" : node.label}
              </text>
            </g>
          );
        })}

        {/* Phone number at bottom-left */}
        <text x="8" y={H - 20} fontSize="5" fill="#2a4a2a" fontFamily="monospace">
          093-4721-008
        </text>
      </svg>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-1.5 px-1">
        <LegendItem color="border-zoo-accent" label="目前位置" />
        <LegendItem color="border-[#3a6a3a]" label="已探索" />
        <LegendItem color="border-[#2a3a2a]" label="未探索" />
      </div>
    </div>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1">
      <span className={`w-2.5 h-2.5 rounded-full border ${color} inline-block`} />
      <span className="text-[9px] text-zoo-muted">{label}</span>
    </div>
  );
}
