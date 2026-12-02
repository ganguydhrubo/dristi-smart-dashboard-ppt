import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Maximize2, Minimize2, RefreshCw } from 'lucide-react';
import { DristiLogo } from './DristiLogo';

interface DeviceFrameProps {
  children: ReactNode;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  refreshTick: number;
  onTriggerRefresh: () => void;
}

const FRAME_NATURAL_WIDTH = 860;
const FRAME_NATURAL_HEIGHT = 642; // 556px bezel + 86px sculpted stand

export function DeviceFrame({
  children,
  isFullscreen,
  onToggleFullscreen,
  refreshTick,
  onTriggerRefresh,
}: DeviceFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [fsScale, setFsScale] = useState(1);

  // Responsive scale for desk hardware view (fits both width and laptop viewport height)
  useEffect(() => {
    const el = containerRef.current;
    if (!el || isFullscreen) return;

    const updateScale = () => {
      const availableWidth = el.clientWidth;
      if (availableWidth <= 0) return;
      const scaleByWidth = (availableWidth - 16) / FRAME_NATURAL_WIDTH;
      // Reserve ~168px for top header + HardwareControlDock + breathing margins on desktop
      const availableHeight = Math.max(360, window.innerHeight - 168);
      const scaleByHeight =
        window.innerWidth >= 768 ? availableHeight / FRAME_NATURAL_HEIGHT : 1;
      const nextScale = Math.min(1, scaleByWidth, scaleByHeight);
      setScale(Number(Math.max(0.35, nextScale).toFixed(4)));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    window.addEventListener('resize', updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [isFullscreen]);

  // Responsive scale for Fullscreen E-Ink display mode (exact 800x480 ratio expanded cleanly)
  useEffect(() => {
    if (!isFullscreen) return;

    const updateFullscreenScale = () => {
      const padX = 48;
      const padY = 88;
      const maxW = Math.max(320, window.innerWidth - padX);
      const maxH = Math.max(240, window.innerHeight - padY);
      const nextScale = Math.min(maxW / 800, maxH / 480, 1.75);
      setFsScale(Number(nextScale.toFixed(4)));
    };

    updateFullscreenScale();
    window.addEventListener('resize', updateFullscreenScale);
    return () => window.removeEventListener('resize', updateFullscreenScale);
  }, [isFullscreen]);

  if (isFullscreen) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Dristi Fullscreen E-Ink Display"
        data-testid="fullscreen-eink-shell"
        className="fixed inset-0 z-50 bg-[#E4E3DC] flex flex-col items-center justify-center p-4 sm:p-6"
      >
        {/* Minimal Fullscreen Controls Bar */}
        <div className="w-full max-w-[1400px] flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-3">
            <DristiLogo variant="header" />
            <span className="text-xs font-mono text-[#5C5951] tabular-nums">
              800 × 480 · Fullscreen E-Ink Mode
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onTriggerRefresh}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1C1A] bg-[#F3F1EA] border border-[#C9C5BA] rounded-lg hover:bg-[#EAE7DE] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#181816]"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Refresh E-Ink</span>
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#F6F5F0] bg-[#181816] rounded-lg hover:bg-[#2E2E2A] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181816]"
            >
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Exit Fullscreen</span>
            </button>
          </div>
        </div>

        {/* Scaled 800x480 Crisp E-Ink Display */}
        <div
          style={{
            width: `${Math.round(800 * fsScale)}px`,
            height: `${Math.round(480 * fsScale)}px`,
          }}
          className="relative flex items-center justify-center"
        >
          <div
            style={{
              width: 800,
              height: 480,
              transform: `scale(${fsScale})`,
              transformOrigin: 'top left',
            }}
            className="absolute top-0 left-0 rounded-[8px] overflow-hidden border-[2px] border-[#1A1A18] shadow-[0_24px_60px_-18px_rgba(24,24,20,0.32)] eink-paper flex flex-col"
          >
            {children}
            {refreshTick > 0 && (
              <div
                key={refreshTick}
                data-testid="eink-refresh-flash"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 eink-refresh-overlay"
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full flex justify-center items-start overflow-hidden"
    >
      {/* Scaled Wrapper matching exact visual height so layout never leaves gaps */}
      <div
        style={{
          width: `${Math.round(FRAME_NATURAL_WIDTH * scale)}px`,
          height: `${Math.round(FRAME_NATURAL_HEIGHT * scale)}px`,
        }}
        className="relative shrink-0"
      >
        <div
          style={{
            width: FRAME_NATURAL_WIDTH,
            height: FRAME_NATURAL_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className="absolute top-0 left-0 flex flex-col items-center"
        >
          {/* Physical Top Hardware Tactile Buttons (Right Shoulder) */}
          <div className="w-[860px] flex justify-end pr-14 h-[6px] relative z-0">
            <div className="flex items-end gap-2.5">
              <button
                type="button"
                onClick={onTriggerRefresh}
                aria-label="Hardware Refresh Button"
                title="Hardware Refresh E-Ink Button"
                className="w-9 h-[5px] rounded-t-[3px] bg-gradient-to-b from-[#DDD9CE] to-[#C8C3B7] border border-b-0 border-[#B7B2A5] hover:from-[#CFCBC0] active:translate-y-[1px] transition-transform cursor-pointer"
              />
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label="Hardware Expand Button"
                title="Hardware Fullscreen Display Button"
                className="w-7 h-[5px] rounded-t-[3px] bg-gradient-to-b from-[#DDD9CE] to-[#C8C3B7] border border-b-0 border-[#B7B2A5] hover:from-[#CFCBC0] active:translate-y-[1px] transition-transform cursor-pointer"
              />
            </div>
          </div>

          {/* Main Rounded Off-White Physical Bezel (860 x 556) */}
          <div
            data-testid="dristi-device-bezel"
            className="relative z-20 w-[860px] h-[556px] rounded-[28px] dristi-bezel border border-[#DAD5C9] pt-[28px] px-[30px] pb-[14px] flex flex-col items-center justify-between"
          >
            {/* Subtle Ambient Light Sensor micro-dot on top bezel */}
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] rounded-full bg-[#C7C2B6] shadow-[inset_0_1px_1px_rgba(0,0,0,0.3)]"
            />

            {/* Recessed 800 x 480 7.5-inch Monochrome E-Ink Display */}
            <div
              data-testid="dristi-eink-viewport"
              className="relative w-[800px] h-[480px] rounded-[6px] dristi-screen-recess overflow-hidden eink-paper flex flex-col"
            >
              {children}

              {/* Subtle Matte Glass Reflection Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-black/[0.04]"
              />

              {/* E-Ink Waveform Refresh Flash Overlay */}
              {refreshTick > 0 && (
                <div
                  key={refreshTick}
                  data-testid="eink-refresh-flash"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 eink-refresh-overlay"
                />
              )}
            </div>

            {/* Bottom Bezel Chin with Debossed DRISTI Logo + Subtle Indian Tricolour Mark */}
            <div className="w-full h-[34px] flex items-center justify-between px-1">
              <span className="font-mono text-[9.5px] tracking-[0.14em] text-[#8E897D] uppercase select-none">
                7.5″ E-Paper · 800×480
              </span>

              <DristiLogo variant="bezel" />

              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label="Expand to Fullscreen E-Ink Mode"
                className="inline-flex items-center gap-1 text-[10px] font-medium text-[#6B675E] hover:text-[#181816] transition-colors cursor-pointer px-1.5 py-0.5 rounded focus-visible:outline-2 focus-visible:outline-[#181816]"
              >
                <Maximize2 className="w-3 h-3" aria-hidden="true" />
                <span>Expand</span>
              </button>
            </div>
          </div>

          {/* Realistic Sculpted Angled Desk Stand */}
          <div className="relative z-10 flex flex-col items-center -mt-[4px]" aria-hidden="true">
            {/* Machined Tapered Neck */}
            <div
              className="w-[152px] h-[46px] dristi-stand-neck"
              style={{
                clipPath: 'polygon(12% 0%, 88% 0%, 96% 100%, 4% 100%)',
              }}
            />
            {/* Weighted Minimalist Ceramic-Aluminum Base Plate */}
            <div className="relative -mt-[2px] w-[330px] h-[22px] rounded-t-[10px] rounded-b-[14px] dristi-stand-base border border-[#CCC7BB]">
              {/* Subtle chamfer specular highlight line */}
              <div className="mx-6 mt-[2px] h-[1px] bg-white/75 rounded-full" />
            </div>
            {/* Realistic Grounded Soft Contact Shadow on Desk Surface */}
            <div className="w-[460px] h-[14px] -mt-[3px] rounded-full bg-[#24201A]/20 blur-[8px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
