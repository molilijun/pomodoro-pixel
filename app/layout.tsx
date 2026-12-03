import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pomodoro Pixel - 像素番茄钟",
  description: "一个像素风格的桌面番茄钟应用，助你专注工作，效率翻倍。¥9 买断，永久使用。",
  openGraph: {
    title: "Pomodoro Pixel - 像素番茄钟",
    description: "像素风桌面番茄钟，¥9 买断",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="pixel-grid min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
