import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "怪談故事集",
  description: "選擇一個故事開始你的冒險。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body className="font-sans antialiased bg-[#161618]">
        {children}
      </body>
    </html>
  );
}
