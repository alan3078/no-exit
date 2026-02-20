"use client";

import { useState, useEffect } from "react";
import MenuBar from "./menu-bar";
import DesktopIcons from "./desktop-icons";
import FinderWindow from "./finder-window";
import MobileIOS from "./mobile-ios";

export default function Desktop() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (isMobile) return <MobileIOS />;

  return (
    <div className="relative w-full h-screen overflow-hidden select-none">
      {/* ===== macOS Wallpaper ===== */}
      <div className="absolute inset-0 z-0">
        {/* Gradient base – dark moody macOS Sonoma-inspired */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0a0a2e 0%, #1a0a3a 20%, #0d1b3e 40%, #0a2a4a 60%, #051a38 80%, #0a0a20 100%)",
          }}
        />

        {/* Blob 1 – purple glow */}
        <div
          className="absolute w-[800px] h-[800px] rounded-full blur-[160px] opacity-30 animate-blob1"
          style={{
            background: "radial-gradient(circle, #6b21a8 0%, transparent 70%)",
            top: "-10%",
            left: "-10%",
          }}
        />

        {/* Blob 2 – teal glow */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[140px] opacity-25 animate-blob2"
          style={{
            background: "radial-gradient(circle, #0d9488 0%, transparent 70%)",
            top: "30%",
            right: "-5%",
          }}
        />

        {/* Blob 3 – blue glow */}
        <div
          className="absolute w-[700px] h-[700px] rounded-full blur-[150px] opacity-20 animate-blob3"
          style={{
            background: "radial-gradient(circle, #2563eb 0%, transparent 70%)",
            bottom: "-15%",
            left: "30%",
          }}
        />

        {/* Blob 4 – pink accent */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-15 animate-blob4"
          style={{
            background: "radial-gradient(circle, #db2777 0%, transparent 70%)",
            top: "50%",
            left: "10%",
          }}
        />

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* ===== Menu Bar ===== */}
      <MenuBar />

      {/* ===== Desktop Icons ===== */}
      <DesktopIcons />

      {/* ===== Finder Window ===== */}
      <div className="relative z-20 pt-7 h-full">
        <FinderWindow />
      </div>
    </div>
  );
}
