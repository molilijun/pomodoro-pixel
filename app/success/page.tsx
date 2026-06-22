'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

function TomatoCelebration() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const map = [
      '...GG...',
      '.GGggG..',
      '......RR',
      '....RRRR',
      '...RRHRR',
      '..RRHHRR',
      '.RRHHHRR',
      '.RRHRRRR',
      'RRRRRRRR',
      'RRSSSRRR',
      'RSSssSRR',
      'RRssRRRR',
      '.RRRRRR.',
    ];
    const cl: Record<string, string> = {
      G: '#27ae60', g: '#1e8449', R: '#e74c3c',
      H: '#ff6b6b', S: '#c0392b', s: '#a93226',
    };
    map.forEach((row, y) => {
      [...row].forEach((ch, x) => {
        if (ch !== '.') {
          ctx.fillStyle = cl[ch] || '#e74c3c';
          ctx.fillRect(x * 6, y * 6, 6, 6);
        }
      });
    });
  }, []);

  return <canvas ref={canvasRef} width="120" height="120" style={{ imageRendering: 'pixelated' }} className="inline-block" />;
}

export default function SuccessPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12 text-center pixel-grid">
      <div className="mb-8">
        <TomatoCelebration />
      </div>

      <h1 className="text-2xl text-white mb-4 tracking-[4px]" style={{ fontFamily: "'Press Start 2P', monospace" }}>
        POMODORO PIXEL
      </h1>
      <p className="text-[9px] text-gray-400 max-w-md mb-8 leading-relaxed tracking-wider">
        点击下方按钮下载软件
      </p>

      <div className="mb-8">
        <Link href="/" className="btn-pixel text-[9px]">
          ← 返回首页
        </Link>
      </div>

      <div className="pixel-box max-w-md w-full">
        <h2 className="text-[9px] text-gray-300 mb-4 tracking-[3px]">⬇ 下载软件</h2>
        <div className="flex flex-col gap-3">
          <a href="https://github.com/molilijun/pomodoro-pixel/releases/download/v1.0.0/pomodoro-pixel-win32.zip" className="btn-pixel text-[9px] text-center !py-3">
            🪟 Windows 下载
          </a>
          <a href="https://github.com/molilijun/pomodoro-pixel/releases/download/v1.0.0/pomodoro-pixel-win32.zip" className="btn-pixel btn-pixel-green text-[9px] text-center !py-3">
            🍎 macOS 下载 (暂用Win版)
          </a>
        </div>
        <p className="text-[7px] text-gray-600 mt-4">
          如遇问题请邮件联系 support@pomodoro-pixel.com
        </p>
      </div>

      <footer className="text-[7px] text-gray-700 mt-12 tracking-wider">
        © 2026 Pomodoro Pixel · Free forever
      </footer>
    </main>
  );
}
