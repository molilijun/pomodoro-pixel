'use client';

function TomatoPixel({ size = 120 }: { size?: number }) {
  const p = size / 12;
  const pixels = [
    [0,0,0,0,3,3,3,3,3,0,0,0],
    [0,0,0,3,4,4,4,4,4,3,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,1,1,1,1,1,0,0,0],
    [0,0,0,1,1,1,1,1,1,1,0,0],
    [0,0,1,1,1,5,5,5,1,1,1,0],
    [0,0,1,1,5,5,5,5,5,1,1,0],
    [0,0,1,1,1,5,5,5,1,1,1,0],
    [0,0,1,1,1,1,2,1,1,1,1,0],
    [0,1,1,1,1,2,2,2,2,1,1,1],
    [0,1,1,1,2,2,6,2,2,2,1,1],
    [1,1,1,1,2,2,6,6,2,2,1,1],
  ];
  const colorMap: Record<number, string> = {
    1: '#e74c3c', 2: '#c0392b', 3: '#27ae60', 4: '#1e8449', 5: '#ff6b6b', 6: '#a93226',
  };

  return (
    <svg width={size} height={size} style={{ imageRendering: 'pixelated' }}>
      {pixels.map((row, y) =>
        row.map((v, x) =>
          v ? <rect key={`${x}-${y}`} x={x * p} y={y * p} width={p} height={p} fill={colorMap[v] || '#e74c3c'} /> : null
        )
      )}
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-12 pixel-grid">
      <header className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <TomatoPixel size={120} />
        </div>
        <div className="inline-block bg-[#1a1a2e] px-8 py-3 mb-6" style={{ border: '3px solid rgba(255,255,255,0.1)' }}>
          <h1 className="text-3xl md:text-4xl tracking-[6px]" style={{ fontFamily: "'Press Start 2P', monospace" }}>
            <span className="text-white">POMODORO</span>
            <br />
            <span className="text-[#e74c3c] text-2xl md:text-3xl">PIXEL</span>
          </h1>
        </div>
        <p className="text-[9px] text-gray-400 max-w-md mx-auto leading-relaxed tracking-wider" style={{ fontFamily: "'Press Start 2P', monospace" }}>
          Pixel desktop pomodoro timer
          <br />
          Free · Open Source
        </p>
      </header>

      {/* Download */}
      <section className="mb-12 w-full max-w-sm">
        <div className="pixel-box text-center !py-8">
          <div className="text-gray-500 text-[9px] mb-4 tracking-[4px]">FREE · FOREVER</div>
          <div className="text-5xl text-white mb-2" style={{ fontFamily: "'Press Start 2P', monospace" }}>
            <span className="text-2xl align-top">$</span>0
          </div>
          <div className="text-[8px] text-gray-500 mb-4 tracking-wider">Windows</div>

          <a href="/api/download" className="btn-pixel w-full block">
            ⬇ Windows 下载 (4.1MB)
          </a>

          <div className="mt-6 pt-4" style={{ borderTop: '1px dashed rgba(255,255,255,0.08)' }}>
            <div className="text-[8px] text-gray-500 mb-3 tracking-wider">Mobile</div>
            <div className="text-[7px] text-gray-600 leading-relaxed">
              Mobile app coming soon. Add to your home screen for PWA access to the web version.
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl w-full mb-12">
        {[
          { title: 'PIXEL FOCUS', desc: 'Pixel-art tomato timer\n25-min focus + breathing animation' },
          { title: 'OFFLINE FIRST', desc: 'Electron desktop app\nWorks offline · No tracking · No ads' },
          { title: 'SMART STATS', desc: 'Auto-track completions\nDaily streaks · Persistent data' },
        ].map(f => (
          <div key={f.title} className="pixel-box text-center !py-6">
            <div className="w-8 h-8 bg-[#e74c3c] mx-auto mb-4" />
            <h3 className="text-[9px] text-[#f39c12] mb-3 tracking-[2px]">{f.title}</h3>
            <p className="text-[8px] text-gray-400 leading-relaxed whitespace-pre-line">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Preview */}
      <section className="max-w-sm w-full mb-12">
        <div className="pixel-box text-center !py-6">
          <div className="inline-block bg-[#1a1a2e] p-6 mb-4" style={{ border: '2px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center justify-center">
              <TomatoPixel size={80} />
            </div>
            <div className="text-white text-2xl tracking-[4px] mt-2" style={{ fontFamily: "'Press Start 2P', monospace" }}>
              25:00
            </div>
            <div className="text-[#f39c12] text-[8px] tracking-[4px] mt-1">FOCUS</div>
            <div className="flex gap-3 justify-center mt-4">
              {['START', 'RESET'].map(b => (
                <span key={b} className="text-[7px] px-4 py-2 bg-[#c0392b]" style={{ border: '2px solid #e74c3c', boxShadow: 'inset -2px -2px 0 rgba(0,0,0,0.2), inset 2px 2px 0 rgba(255,255,255,0.1)' }}>
                  {b}
                </span>
              ))}
            </div>
          </div>
          <p className="text-[8px] text-gray-600">* Actual app screen</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full mb-12">
        <h2 className="text-[9px] text-center text-gray-400 mb-6 tracking-[4px]">FAQ</h2>
        {[
          { q: 'What platforms?', a: 'Windows 10/11 and macOS. Linux in development.' },
          { q: 'Is it really free?', a: 'Yes, Pomodoro Pixel is completely free and open source.' },
        ].map(faq => (
          <div key={faq.q} className="pixel-box text-left !py-4 mb-4">
            <h3 className="text-[9px] text-[#f39c12] mb-2">{faq.q}</h3>
            <p className="text-[8px] text-gray-400 leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </section>

      <footer className="text-[7px] text-gray-700 text-center pb-8 tracking-wider">
        <p>© 2026 Pomodoro Pixel · Free forever</p>
      </footer>
    </main>
  );
}
