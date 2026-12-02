import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Minimize2,
  Pencil,
  Presentation,
  Printer,
  RotateCcw,
} from 'lucide-react';
import type { PitchSlide } from '../../types/pitchDeck';
import { exportDeckAsMarkdown, navigateSlideIndex } from '../../utils/pitchDeckLogic';
import { SlideCanvas } from './SlideCanvas';
import { SlideEditorPanel } from './SlideEditorPanel';

interface PitchDeckViewProps {
  slides: PitchSlide[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  isEditing: boolean;
  onToggleEditing: () => void;
  isPresenting: boolean;
  onTogglePresenting: () => void;
  onUpdateField: (
    slideId: string,
    patch: Partial<
      Pick<
        PitchSlide,
        | 'kicker'
        | 'title'
        | 'subtitle'
        | 'epistemicNote'
        | 'calloutTitle'
        | 'calloutText'
        | 'citation'
        | 'speakerNotes'
      >
    >
  ) => void;
  onUpdateBullet: (
    slideId: string,
    bulletId: string,
    patch: { label?: string; detail?: string; tag?: string }
  ) => void;
  onAddBullet: (slideId: string, label: string, detail: string) => void;
  onRemoveBullet: (slideId: string, bulletId: string) => void;
  onResetSlide: (slideId: string) => void;
  onResetDeck: () => void;
  liveDemoPreview: ReactNode;
  onOpenLiveDevice: () => void;
}

const SLIDE_W = 1200;
const SLIDE_H = 675;

const LAYOUT_LABELS: Record<PitchSlide['layout'], string> = {
  cover: 'Cover',
  problem: 'Problem',
  solution: 'Product',
  hardware: 'Hardware',
  'live-demo': 'Live OS',
  'why-now': 'Why Now',
  market: 'Market',
  competition: 'Competition',
  customers: 'Customers',
  'business-model': 'Model',
  roadmap: 'Roadmap',
  gtm: 'GTM',
  financials: 'Financials',
  vision: 'Vision',
};

export function PitchDeckView({
  slides,
  activeIndex,
  onChangeIndex,
  isEditing,
  onToggleEditing,
  isPresenting,
  onTogglePresenting,
  onUpdateField,
  onUpdateBullet,
  onAddBullet,
  onRemoveBullet,
  onResetSlide,
  onResetDeck,
  liveDemoPreview,
  onOpenLiveDevice,
}: PitchDeckViewProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageScale, setStageScale] = useState(0.75);
  const [presentScale, setPresentScale] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  const currentSlide = slides[activeIndex] ?? slides[0];

  // Mount print-all-slides container only during print
  useEffect(() => {
    const onBeforePrint = () => setIsPrinting(true);
    const onAfterPrint = () => setIsPrinting(false);
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', onBeforePrint);
      window.removeEventListener('afterprint', onAfterPrint);
    };
  }, []);

  // Keyboard navigation for slides (disabled while typing inside inputs/textareas)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isInput) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        onChangeIndex(navigateSlideIndex(activeIndex, 1, slides.length));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        onChangeIndex(navigateSlideIndex(activeIndex, -1, slides.length));
      } else if (e.key === 'Home') {
        e.preventDefault();
        onChangeIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        onChangeIndex(slides.length - 1);
      } else if (e.key === 'Escape' && isPresenting) {
        e.preventDefault();
        onTogglePresenting();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, slides.length, onChangeIndex, isPresenting, onTogglePresenting]);

  // Fit 1200x675 slide stage cleanly inside available workspace box
  useEffect(() => {
    const el = stageRef.current;
    if (!el || isPresenting) return;

    const recompute = () => {
      const padX = 36;
      const padY = 28;
      const availW = Math.max(260, el.clientWidth - padX);
      const availH = Math.max(180, el.clientHeight - padY);
      const s = Math.min(availW / SLIDE_W, availH / SLIDE_H, 1.05);
      setStageScale(Number(Math.max(0.24, s).toFixed(4)));
    };

    recompute();
    const obs = new ResizeObserver(recompute);
    obs.observe(el);
    return () => obs.disconnect();
  }, [isPresenting, isEditing, showNotes]);

  // Fit presenter mode full-viewport 16:9 canvas
  useEffect(() => {
    if (!isPresenting) return;
    const recompute = () => {
      const availW = Math.max(320, window.innerWidth - 48);
      const availH = Math.max(220, window.innerHeight - 92);
      const s = Math.min(availW / SLIDE_W, availH / SLIDE_H, 1.45);
      setPresentScale(Number(Math.max(0.25, s).toFixed(4)));
    };
    recompute();
    window.addEventListener('resize', recompute);
    return () => window.removeEventListener('resize', recompute);
  }, [isPresenting]);

  const handleDownloadMarkdown = () => {
    const md = exportDeckAsMarkdown(slides);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dristi-investor-pitch-deck.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrintPdf = () => {
    setIsPrinting(true);
    window.setTimeout(() => {
      window.print();
    }, 60);
  };

  if (isPresenting) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Dristi Investor Pitch Deck Presenter Mode"
        data-testid="pitch-presenter-overlay"
        className="fixed inset-0 z-50 bg-[#0E0E0D] flex flex-col items-center justify-between p-4 sm:p-6"
      >
        <div className="w-full max-w-[1440px] flex items-center justify-between text-[#E6E3DC]">
          <span className="font-mono text-xs tabular-nums">
            Slide {String(currentSlide.number).padStart(2, '0')} / {String(slides.length).padStart(2, '0')} · {currentSlide.kicker}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeIndex(navigateSlideIndex(activeIndex, -1, slides.length))}
              disabled={activeIndex === 0}
              aria-label="Previous slide"
              className="p-1.5 rounded-md border border-white/20 text-[#F4F3EE] hover:bg-white/10 disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex(navigateSlideIndex(activeIndex, 1, slides.length))}
              disabled={activeIndex === slides.length - 1}
              aria-label="Next slide"
              className="p-1.5 rounded-md border border-white/20 text-[#F4F3EE] hover:bg-white/10 disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onTogglePresenting}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#FAF9F5] text-[#141412] rounded-md hover:bg-[#E4E1D9] cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Exit Presenter</span>
            </button>
          </div>
        </div>

        <div
          style={{
            width: Math.round(SLIDE_W * presentScale),
            height: Math.round(SLIDE_H * presentScale),
          }}
          className="relative shrink-0"
        >
          <div
            style={{
              width: SLIDE_W,
              height: SLIDE_H,
              transform: `scale(${presentScale})`,
              transformOrigin: 'top left',
            }}
            className="absolute top-0 left-0 rounded-[8px] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]"
          >
            <SlideCanvas
              slide={currentSlide}
              totalSlides={slides.length}
              liveDemoPreview={liveDemoPreview}
              onOpenLiveDevice={() => {
                onTogglePresenting();
                onOpenLiveDevice();
              }}
            />
          </div>
        </div>

        <p className="font-mono text-[11px] text-[#9E9B92] max-w-[960px] text-center truncate">
          Speaker Note: {currentSlide.speakerNotes}
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Interactive Studio Workspace (Hidden during print) */}
      <div className="print:hidden flex-1 flex overflow-hidden min-h-0">
        {/* Left Filmstrip Slide Navigator */}
        <aside
          aria-label="Pitch Deck Slides"
          className="hidden lg:flex w-[228px] shrink-0 border-r border-[#D4CFC3] bg-[#F2EFE8]/90 flex-col overflow-hidden"
        >
          <div className="px-3.5 py-2.5 border-b border-[#D4CFC3] flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#4C4942]">
              Slides ({slides.length})
            </span>
            <button
              type="button"
              onClick={onResetDeck}
              title="Reset all slides to original deck"
              aria-label="Reset entire deck"
              className="p-1 text-[#66635B] hover:text-[#141412] hover:bg-[#E4E1D9] rounded cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-2 space-y-1">
            {slides.map((s, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-current={active ? 'step' : undefined}
                  className={`w-full text-left px-2.5 py-2 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#141412] text-[#FAF9F5] border-[#141412]'
                      : 'bg-[#F8F6F1] text-[#262522] border-transparent hover:border-[#CFCAC0] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tabular-nums">
                    <span className={active ? 'text-[#C8C5BC]' : 'text-[#6E6A61]'}>
                      {String(s.number).padStart(2, '0')}
                    </span>
                    <span
                      className={`truncate ml-2 ${
                        active ? 'text-[#D6D3CB]' : 'text-[#7A766D]'
                      }`}
                    >
                      {LAYOUT_LABELS[s.layout]}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11.5px] font-medium leading-snug line-clamp-2">
                    {s.title}
                  </p>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Center Live 16:9 Preview Canvas + Bottom Deck Controls */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <div
            ref={stageRef}
            className="flex-1 flex items-center justify-center overflow-hidden p-4"
          >
            <div
              style={{
                width: Math.round(SLIDE_W * stageScale),
                height: Math.round(SLIDE_H * stageScale),
              }}
              className="relative shrink-0"
            >
              <div
                style={{
                  width: SLIDE_W,
                  height: SLIDE_H,
                  transform: `scale(${stageScale})`,
                  transformOrigin: 'top left',
                }}
                className="absolute top-0 left-0 rounded-[10px] overflow-hidden border border-[#CFCAC0] shadow-[0_24px_54px_-22px_rgba(24,22,18,0.28)]"
              >
                <SlideCanvas
                  slide={currentSlide}
                  totalSlides={slides.length}
                  liveDemoPreview={liveDemoPreview}
                  onOpenLiveDevice={onOpenLiveDevice}
                />
              </div>
            </div>
          </div>

          {/* Optional Speaker Notes Strip */}
          {showNotes && (
            <div className="px-5 py-2.5 bg-[#F5F3ED] border-t border-[#D4CFC3] text-[12px] text-[#35332E]">
              <span className="font-mono text-[10.5px] font-semibold uppercase text-[#5C5951] mr-2">
                Speaker Notes:
              </span>
              <span>{currentSlide.speakerNotes}</span>
            </div>
          )}

          {/* Clean Bottom Deck Control Bar */}
          <div className="px-4 sm:px-6 py-2.5 bg-[#F4F2EC]/95 border-t border-[#D4CFC3] flex flex-wrap items-center justify-between gap-3 shrink-0">
            {/* Prev / Slide Counter / Next */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onChangeIndex(navigateSlideIndex(activeIndex, -1, slides.length))}
                disabled={activeIndex === 0}
                aria-label="Previous slide"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1D1C19] bg-[#ECE9E0] hover:bg-[#E2DFD5] border border-[#CFCAC0] rounded-lg disabled:opacity-40 cursor-pointer whitespace-nowrap"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>

              <span
                data-testid="pitch-slide-counter"
                className="px-2 font-mono text-xs font-semibold text-[#181816] tabular-nums whitespace-nowrap"
              >
                {String(currentSlide.number).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={() => onChangeIndex(navigateSlideIndex(activeIndex, 1, slides.length))}
                disabled={activeIndex === slides.length - 1}
                aria-label="Next slide"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1D1C19] bg-[#ECE9E0] hover:bg-[#E2DFD5] border border-[#CFCAC0] rounded-lg disabled:opacity-40 cursor-pointer whitespace-nowrap"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Slide Tools: Edit, Notes, Print PDF, Export MD, Present */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setShowNotes((v) => !v)}
                aria-pressed={showNotes}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  showNotes
                    ? 'bg-[#181816] text-[#F5F4EF] border-[#181816]'
                    : 'text-[#1D1C19] bg-[#ECE9E0] hover:bg-[#E2DFD5] border-[#CFCAC0]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Notes</span>
              </button>

              <button
                type="button"
                onClick={onToggleEditing}
                aria-pressed={isEditing}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  isEditing
                    ? 'bg-[#181816] text-[#F5F4EF] border-[#181816]'
                    : 'text-[#1D1C19] bg-[#ECE9E0] hover:bg-[#E2DFD5] border-[#CFCAC0]'
                }`}
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEditing ? 'Done Editing' : 'Edit Slide'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadMarkdown}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#1D1C19] bg-[#ECE9E0] hover:bg-[#E2DFD5] border border-[#CFCAC0] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export MD</span>
              </button>

              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#1D1C19] bg-[#ECE9E0] hover:bg-[#E2DFD5] border border-[#CFCAC0] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print / PDF</span>
              </button>

              <button
                type="button"
                onClick={onTogglePresenting}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#F6F5F0] bg-[#181816] hover:bg-[#2E2E2A] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Present</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Live Slide Editor Drawer */}
        {isEditing && (
          <SlideEditorPanel
            slide={currentSlide}
            onUpdateField={(patch) => onUpdateField(currentSlide.id, patch)}
            onUpdateBullet={(bId, patch) => onUpdateBullet(currentSlide.id, bId, patch)}
            onAddBullet={(label, detail) => onAddBullet(currentSlide.id, label, detail)}
            onRemoveBullet={(bId) => onRemoveBullet(currentSlide.id, bId)}
            onResetSlide={() => onResetSlide(currentSlide.id)}
            onClose={onToggleEditing}
          />
        )}
      </div>

      {/* Dedicated Print / Export-to-PDF All-Slides Container (mounted on print) */}
      {isPrinting && (
        <div className="hidden print:block bg-white">
          {slides.map((s) => (
            <div key={s.id} className="pitch-print-page">
              <SlideCanvas
                slide={s}
                totalSlides={slides.length}
                liveDemoPreview={s.layout === 'live-demo' ? liveDemoPreview : undefined}
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
