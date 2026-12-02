import { useState } from 'react';
import { Check, Clock, Download, LayoutGrid, Maximize2, RefreshCw } from 'lucide-react';
import type { LayoutPreset, TimeMode } from '../types/dristi';

interface HardwareControlDockProps {
  timeMode: TimeMode;
  onChangeTimeMode: (mode: TimeMode) => void;
  layoutPreset: LayoutPreset;
  onChangeLayoutPreset: (preset: LayoutPreset) => void;
  onTriggerRefresh: () => void;
  onToggleFullscreen: () => void;
}

const LAYOUT_OPTIONS: { id: LayoutPreset; label: string }[] = [
  { id: 'executive', label: 'Executive' },
  { id: 'focus', label: 'Focus' },
  { id: 'dense', label: 'Dense' },
];

export function HardwareControlDock({
  timeMode,
  onChangeTimeMode,
  layoutPreset,
  onChangeLayoutPreset,
  onTriggerRefresh,
  onToggleFullscreen,
}: HardwareControlDockProps) {
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');

  const handleDownloadZip = async () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}dristi-smart-dashboard.zip`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = 'dristi-smart-dashboard.zip';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
      setDownloadState('done');
      window.setTimeout(() => setDownloadState('idle'), 2500);
    } catch {
      // Fallback to direct anchor navigation
      const anchor = document.createElement('a');
      anchor.href = `${import.meta.env.BASE_URL}dristi-smart-dashboard.zip`;
      anchor.download = 'dristi-smart-dashboard.zip';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setDownloadState('idle');
    }
  };

  return (
    <section
      aria-label="Dristi Hardware Controls"
      className="w-full max-w-[860px] mx-auto bg-[#F4F2EC]/90 border border-[#D4CFC3] rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-[0_4px_16px_-8px_rgba(24,22,18,0.12)]"
    >
      {/* Time Mode Toggle: Fixed Reference Time vs Real System Time */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#55524B] whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 text-[#3F3D38]" aria-hidden="true" />
          <span>Clock</span>
        </span>
        <div
          role="group"
          aria-label="Clock mode"
          className="inline-flex items-center p-0.5 bg-[#E6E3DA] rounded-lg border border-[#D5D0C4]"
        >
          <button
            type="button"
            onClick={() => onChangeTimeMode('reference')}
            aria-pressed={timeMode === 'reference'}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              timeMode === 'reference'
                ? 'bg-[#181816] text-[#F5F4EF]'
                : 'text-[#4C4942] hover:text-[#181816]'
            }`}
          >
            09:41 Ref
          </button>
          <button
            type="button"
            onClick={() => onChangeTimeMode('live')}
            aria-pressed={timeMode === 'live'}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              timeMode === 'live'
                ? 'bg-[#181816] text-[#F5F4EF]'
                : 'text-[#4C4942] hover:text-[#181816]'
            }`}
          >
            Live Time
          </button>
        </div>
      </div>

      {/* Layout Switcher */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#55524B] whitespace-nowrap">
          <LayoutGrid className="w-3.5 h-3.5 text-[#3F3D38]" aria-hidden="true" />
          <span>Layout</span>
        </span>
        <div
          role="group"
          aria-label="Dashboard layout preset"
          className="inline-flex items-center p-0.5 bg-[#E6E3DA] rounded-lg border border-[#D5D0C4]"
        >
          {LAYOUT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeLayoutPreset(opt.id)}
              aria-pressed={layoutPreset === opt.id}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                layoutPreset === opt.id
                  ? 'bg-[#181816] text-[#F5F4EF]'
                  : 'text-[#4C4942] hover:text-[#181816]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hardware Actions: Refresh E-Ink + Download ZIP + Fullscreen */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onTriggerRefresh}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#1D1C19] bg-[#ECE9E0] hover:bg-[#E2DFD5] border border-[#CFCAC0] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#181816]"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Refresh</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadZip}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#1D1C19] bg-[#ECE9E0] hover:bg-[#E2DFD5] border border-[#CFCAC0] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#181816]"
        >
          {downloadState === 'done' ? (
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>
            {downloadState === 'downloading'
              ? 'Preparing...'
              : downloadState === 'done'
              ? 'ZIP Downloaded'
              : 'Download ZIP'}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#F6F5F0] bg-[#181816] hover:bg-[#2E2E2A] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181816]"
        >
          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Fullscreen</span>
        </button>
      </div>
    </section>
  );
}
