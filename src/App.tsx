import { useState } from 'react';
import { Download, Monitor, Tablet, Smartphone, ExternalLink } from 'lucide-react';

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export default function App() {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');

  const frameWidth =
    viewport === 'desktop' ? '100%' : viewport === 'tablet' ? '820px' : '390px';

  return (
    <div className="min-h-screen flex flex-col bg-[#151515] text-[#F8F6F2]">
      <header className="h-14 px-4 md:px-6 bg-[#202124] border-b border-[#2E3035] flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-bold text-sm md:text-base tracking-tight text-white whitespace-nowrap truncate">
            Quantum Appliance Repair
          </span>
          <span className="hidden sm:inline text-xs text-[#B4B7BE] whitespace-nowrap">
            Static HTML Package · 44 Pages
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#151515] p-1 rounded border border-[#2E3035]">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            aria-label="Desktop preview"
            className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
              viewport === 'desktop'
                ? 'bg-[#C62828] text-white'
                : 'text-[#B4B7BE] hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setViewport('tablet')}
            aria-label="Tablet preview"
            className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
              viewport === 'tablet'
                ? 'bg-[#C62828] text-white'
                : 'text-[#B4B7BE] hover:text-white'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Tablet</span>
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            aria-label="Mobile preview"
            className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
              viewport === 'mobile'
                ? 'bg-[#C62828] text-white'
                : 'text-[#B4B7BE] hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Mobile</span>
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/quantum-appliance-repair/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border border-[#3E4148] text-white hover:bg-[#2E3035] transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Full Tab</span>
          </a>
          <a
            href="/quantum-appliance-repair-complete.zip"
            download="quantum-appliance-repair-complete.zip"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-semibold bg-[#C62828] hover:bg-[#8E1717] text-white transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download ZIP</span>
          </a>
        </div>
      </header>

      <main className="flex-1 flex justify-center bg-[#151515] overflow-hidden">
        <iframe
          title="Quantum Appliance Repair Static Website Preview"
          src="/quantum-appliance-repair/index.html"
          style={{ width: frameWidth, height: 'calc(100vh - 3.5rem)' }}
          className="bg-white border-0 transition-all duration-200"
        />
      </main>
    </div>
  );
}
