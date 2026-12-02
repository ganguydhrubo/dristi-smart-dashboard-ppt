import type { ReactNode } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { PitchSlide } from '../../types/pitchDeck';

interface SlideCanvasProps {
  slide: PitchSlide;
  totalSlides: number;
  liveDemoPreview?: ReactNode;
  onOpenLiveDevice?: () => void;
}

function TricolourHairline() {
  return (
    <span className="inline-flex items-center gap-[2px]" aria-hidden="true">
      <span className="w-3.5 h-[3px] bg-[#E8832A] rounded-[0.5px]" />
      <span className="w-3.5 h-[3px] bg-[#FFFFFF] ring-[0.5px] ring-[#B8B4A9] rounded-[0.5px]" />
      <span className="w-3.5 h-[3px] bg-[#167A34] rounded-[0.5px]" />
    </span>
  );
}

function ResilientImage({
  src,
  alt,
  className,
}: {
  src?: string;
  alt?: string;
  className?: string;
}) {
  if (!src) {
    return (
      <div className={`bg-[#E7E4DC] border border-[#D4CFC3] flex items-center justify-center text-xs font-mono text-[#6B675E] ${className ?? ''}`}>
        Dristi Visual
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt || 'Dristi product visual'}
      referrerPolicy="no-referrer"
      className={className}
    />
  );
}

const COMPETITION_ROWS = [
  {
    feature: 'Always-On Zero-Glare E-Ink',
    dristi: 'Yes',
    trmnl: 'Yes',
    smartDisplay: 'No (LCD)',
    tablet: 'No (LCD/OLED)',
    laptop: 'No',
  },
  {
    feature: 'Multi-Month Battery Target',
    dristi: '6–8 mo*',
    trmnl: '2–6 mo',
    smartDisplay: 'Wall Power',
    tablet: '1–2 days',
    laptop: 'Hours',
  },
  {
    feature: 'AI Agent Lifecycle UX',
    dristi: 'Core Focus',
    trmnl: 'Custom Plugin',
    smartDisplay: 'None',
    tablet: 'App Tabs',
    laptop: 'Web Consoles',
  },
  {
    feature: 'Visible With Laptop Closed',
    dristi: '24/7 Desk',
    trmnl: '24/7 Desk',
    smartDisplay: '24/7 Desk',
    tablet: 'Auto-Sleeps',
    laptop: 'Closed',
  },
  {
    feature: 'Distraction-Free Restraint',
    dristi: 'High',
    trmnl: 'High',
    smartDisplay: 'Low (Ads/Feeds)',
    tablet: 'Low (Notifs)',
    laptop: 'Low (Tabs)',
  },
  {
    feature: 'India-Led R&D & Pricing',
    dristi: 'Yes (INR/USD)',
    trmnl: 'US ($130–$150)',
    smartDisplay: 'Global',
    tablet: 'Global ($350+)',
    laptop: 'Global',
  },
];

const USE_OF_FUNDS = [
  { label: 'Hardware R&D, EVT/DVT & Battery Validation', pct: 45, style: 'bg-[#141412]' },
  { label: 'AI Agent OS, Connectors & Cloud Sync', pct: 25, style: 'bg-[#464641]' },
  { label: 'DFM Tooling, Certifications & Pilot Batch', pct: 15, style: 'eink-dither border border-[#141412]' },
  { label: 'Community GTM, Pre-Orders & Ops', pct: 15, style: 'bg-[#C8C5BC]' },
];

export function SlideCanvas({
  slide,
  totalSlides,
  liveDemoPreview,
  onOpenLiveDevice,
}: SlideCanvasProps) {
  const isDark = slide.layout === 'vision';
  const slideNum = String(slide.number).padStart(2, '0');
  const totalNum = String(totalSlides).padStart(2, '0');

  const renderBody = () => {
    switch (slide.layout) {
      case 'cover':
        return (
          <div className="flex-1 grid grid-cols-[1.08fr_1fr] gap-8 items-center">
            <div className="flex flex-col justify-between h-full py-2">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <TricolourHairline />
                  <span className="font-mono text-[12px] tracking-[0.14em] uppercase text-[#5A5750]">
                    {slide.kicker}
                  </span>
                </div>
                <h1 className="font-display text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#141412] text-balance">
                  {slide.title}
                </h1>
                <p className="mt-4 text-[17px] leading-[1.55] text-[#45433D] max-w-[500px]">
                  {slide.subtitle}
                </p>

                {slide.calloutText && (
                  <div className="mt-6 pt-4 border-t border-[#141412]/20">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5C5951]">
                      {slide.calloutTitle}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.5] text-[#1D1C19] font-medium">
                      {slide.calloutText}
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#141412]">
                {slide.bullets.slice(0, 3).map((b) => (
                  <div key={b.id}>
                    <p className="font-mono text-[10.5px] text-[#615E56]">{b.label}</p>
                    <p className="mt-0.5 text-[13px] font-semibold text-[#141412] leading-snug">
                      {b.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-[515px] rounded-[14px] overflow-hidden border border-[#D4CFC3] bg-[#ECEAE3] shadow-[0_18px_40px_-20px_rgba(20,18,14,0.28)]">
              <ResilientImage
                src={slide.imageUrl}
                alt={slide.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        );

      case 'problem':
        return (
          <div className="flex-1 grid grid-cols-[1.1fr_1fr] gap-8 items-stretch pt-2">
            <div className="flex flex-col justify-between">
              <ul className="space-y-4">
                {slide.bullets.map((b, idx) => (
                  <li key={b.id} className="pb-3.5 border-b border-[#141412]/15 last:border-b-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[12px] font-semibold text-[#5C5951] tabular-nums">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-[17px] font-bold text-[#141412]">
                        {b.label}
                      </h3>
                    </div>
                    <p className="mt-1 pl-7 text-[14px] leading-[1.48] text-[#45433D]">
                      {b.detail}
                    </p>
                  </li>
                ))}
              </ul>

              {slide.calloutText && (
                <div className="p-4 rounded-[8px] border border-[#141412] bg-[#EFECE5]">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#141412]">
                    {slide.calloutTitle}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.48] text-[#262522]">
                    {slide.calloutText}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4">
              <div className="h-[275px] rounded-[10px] overflow-hidden border border-[#D4CFC3]">
                <ResilientImage
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Monochrome Visual Contrast Diagram */}
              <div className="flex-1 rounded-[10px] border border-[#141412]/25 bg-[#F3F1EB] p-4 flex flex-col justify-between">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#55524B]">
                  Overnight Agent Oversight Flow
                </p>
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 my-2">
                  <div className="space-y-1 text-[11.5px] font-mono text-[#2F2E2A]">
                    <div className="px-2 py-1 border border-[#141412]/30 bg-white rounded-[3px]">
                      Lead Research Agent
                    </div>
                    <div className="px-2 py-1 border border-[#141412]/30 bg-white rounded-[3px]">
                      Board Report Agent
                    </div>
                    <div className="px-2 py-1 border border-[#141412]/30 bg-white rounded-[3px]">
                      Sales & Content Agents
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#141412]" aria-hidden="true" />
                  <div className="p-3 rounded-[4px] bg-[#141412] text-[#F5F4EF] text-center">
                    <p className="font-display text-[14px] font-bold">1 Calm Glance</p>
                    <p className="mt-1 font-mono text-[10.5px] text-[#D3D1C9]">
                      Dristi E-Ink Desk Display · Laptop Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'solution':
        return (
          <div className="flex-1 grid grid-cols-[0.82fr_1.18fr] gap-7 items-stretch pt-2">
            <div className="flex flex-col justify-between rounded-[12px] overflow-hidden border border-[#D4CFC3] bg-[#F1EFE8]">
              <div className="flex-1 overflow-hidden">
                <ResilientImage
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-3 border-t border-[#D4CFC3] flex items-center justify-between text-[11.5px] font-mono text-[#3F3D38]">
                <span>7.5″ Monochrome E-Ink</span>
                <span>24/7 Ambient Desk Presence</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {slide.bullets.map((b, i) => (
                <div
                  key={b.id}
                  className="p-3.5 rounded-[8px] border border-[#141412]/20 bg-[#F7F6F1] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] text-[#66635B] tabular-nums">
                        0{i + 1}
                      </span>
                      {b.tag && (
                        <span className="font-mono text-[10px] font-semibold text-[#141412] underline underline-offset-2">
                          {b.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 font-display text-[15px] font-bold text-[#141412] leading-snug">
                      {b.label}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[1.45] text-[#4A4842]">
                      {b.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'hardware':
        return (
          <div className="flex-1 grid grid-cols-[1.18fr_0.88fr] gap-7 items-stretch pt-2">
            <div className="rounded-[12px] overflow-hidden border border-[#D4CFC3] bg-[#FAF9F5] flex flex-col">
              <div className="flex-1 overflow-hidden">
                <ResilientImage
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  className="w-full h-full object-contain bg-[#FAF9F5]"
                />
              </div>
              <div className="px-4 py-2.5 border-t border-[#D4CFC3] bg-[#F2F0E9] flex items-center justify-between font-mono text-[11px] text-[#4C4942]">
                <span>Isometric Exploded Hardware Architecture</span>
                <span>Concept Render · Phase 2 EVT Target</span>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <ul className="divide-y divide-[#141412]/15">
                {slide.bullets.map((b) => (
                  <li key={b.id} className="py-2.5 first:pt-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-[14.5px] font-bold text-[#141412]">
                        {b.label}
                      </h3>
                      {b.tag && (
                        <span className="font-mono text-[10px] text-[#55524B] shrink-0">
                          [{b.tag}]
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#46443E]">
                      {b.detail}
                    </p>
                  </li>
                ))}
              </ul>

              {slide.calloutText && (
                <div className="p-3.5 rounded-[8px] bg-[#141412] text-[#F5F4EF]">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#C8C5BC]">
                    {slide.calloutTitle}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-[1.48] text-[#ECEAE3]">
                    {slide.calloutText}
                  </p>
                </div>
              )}
            </div>
          </div>
        );

      case 'live-demo':
        return (
          <div className="flex-1 grid grid-cols-[0.78fr_1.22fr] gap-7 items-center pt-2">
            <div className="flex flex-col justify-between h-full py-1">
              <ul className="space-y-4">
                {slide.bullets.map((b, i) => (
                  <li key={b.id} className="pb-3 border-b border-[#141412]/15 last:border-b-0">
                    <p className="font-mono text-[10.5px] text-[#5E5B53]">0{i + 1}</p>
                    <h3 className="font-display text-[15.5px] font-bold text-[#141412] mt-0.5">
                      {b.label}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.48] text-[#45433D]">
                      {b.detail}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="p-3.5 rounded-[8px] border border-[#141412]/25 bg-[#F2F0E9]">
                <p className="text-[12.5px] leading-[1.45] text-[#282724]">
                  {slide.calloutText}
                </p>
                {onOpenLiveDevice && (
                  <button
                    type="button"
                    onClick={onOpenLiveDevice}
                    className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-semibold bg-[#141412] text-[#F5F4EF] rounded-[6px] hover:bg-[#2C2C28] transition-colors cursor-pointer"
                  >
                    <span>Open Full Interactive Device</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Embedded Live Scaled 800x480 E-Ink Prototype */}
            <div className="flex flex-col items-center justify-center">
              <div className="p-3 rounded-[18px] dristi-bezel border border-[#D4CFC3] shadow-[0_18px_38px_-18px_rgba(24,22,18,0.28)]">
                <div
                  style={{ width: 640, height: 384 }}
                  className="relative overflow-hidden rounded-[5px] dristi-screen-recess"
                >
                  <div
                    style={{
                      width: 800,
                      height: 480,
                      transform: 'scale(0.8)',
                      transformOrigin: 'top left',
                    }}
                    className="eink-paper flex flex-col"
                  >
                    {liveDemoPreview}
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between px-1">
                  <span className="font-mono text-[9.5px] text-[#7D796E] uppercase">
                    Live Working Prototype · Click Any Tab Inside
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold tracking-[0.22em] text-[#4A4740]">
                    <TricolourHairline />
                    <span>DRISTI</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'why-now':
        return (
          <div className="flex-1 flex flex-col justify-between pt-3">
            <div className="grid grid-cols-3 gap-5 flex-1 items-stretch">
              {slide.bullets.map((b, idx) => {
                const highlight = idx === 2;
                return (
                  <div
                    key={b.id}
                    className={`p-5 rounded-[10px] border flex flex-col justify-between ${
                      highlight
                        ? 'bg-[#141412] text-[#F5F4EF] border-[#141412]'
                        : 'bg-[#F5F3ED] text-[#141412] border-[#141412]/20'
                    }`}
                  >
                    <div>
                      <p
                        className={`font-mono text-[11px] uppercase tracking-[0.08em] ${
                          highlight ? 'text-[#C8C5BC]' : 'text-[#5E5B53]'
                        }`}
                      >
                        Era 0{idx + 1}
                      </p>
                      <h3 className="mt-2 font-display text-[20px] font-bold leading-snug">
                        {b.label}
                      </h3>
                      <p
                        className={`mt-3 text-[14px] leading-[1.55] ${
                          highlight ? 'text-[#DFDDD6]' : 'text-[#47453F]'
                        }`}
                      >
                        {b.detail}
                      </p>
                    </div>
                    <div
                      className={`mt-5 pt-3 border-t font-mono text-[11px] ${
                        highlight
                          ? 'border-white/20 text-[#F5F4EF]'
                          : 'border-[#141412]/15 text-[#5A5750]'
                      }`}
                    >
                      {idx === 0
                        ? 'Interface: Manual Browser Tabs'
                        : idx === 1
                        ? 'Interface: Interruptive Push Feeds'
                        : 'Interface: Calm Always-On Physical Desk Surface'}
                    </div>
                  </div>
                );
              })}
            </div>

            {slide.calloutText && (
              <div className="mt-5 p-4 rounded-[8px] border border-[#141412]/25 bg-[#F2F0E9] flex items-baseline justify-between gap-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#141412] shrink-0">
                  {slide.calloutTitle}
                </span>
                <p className="text-[13.5px] leading-[1.45] text-[#2F2E2A] flex-1">
                  {slide.calloutText}
                </p>
              </div>
            )}
          </div>
        );

      case 'market':
        return (
          <div className="flex-1 grid grid-cols-[1.05fr_1fr] gap-7 items-stretch pt-2">
            {/* Left: Verified Third-Party Market Trajectory SVG Chart */}
            <div className="p-4 rounded-[10px] border border-[#141412]/25 bg-[#F7F6F1] flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-[15px] font-bold text-[#141412]">
                    Global AI Agents Market Trajectory (USD Billions)
                  </h3>
                  <span className="font-mono text-[10.5px] font-semibold text-[#141412]">
                    Verified Data
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#5B5850] mt-0.5 tabular-nums">
                  MarketsandMarkets: $7.84B (2025) → $52.62B (2030) · 46.3% CAGR
                </p>

                <svg
                  viewBox="0 0 460 185"
                  className="w-full h-[180px] mt-3"
                  role="img"
                  aria-label="Verified AI Agents Market growth from 7.84 billion in 2025 to 52.62 billion in 2030"
                >
                  {[
                    { yr: '2025', val: 7.84, h: 24 },
                    { yr: '2026E', val: 11.5, h: 36 },
                    { yr: '2027E', val: 16.8, h: 52 },
                    { yr: '2028E', val: 24.6, h: 74 },
                    { yr: '2029E', val: 36.0, h: 105 },
                    { yr: '2030P', val: 52.62, h: 144 },
                  ].map((bar, i) => {
                    const x = 22 + i * 72;
                    const y = 158 - bar.h;
                    const isEndpoint = i === 0 || i === 5;
                    return (
                      <g key={bar.yr}>
                        <rect
                          x={x}
                          y={y}
                          width="42"
                          height={bar.h}
                          rx="2"
                          fill={isEndpoint ? '#141412' : '#7A776E'}
                          fillOpacity={isEndpoint ? '1' : '0.45'}
                        />
                        <text
                          x={x + 21}
                          y={y - 6}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontFamily="IBM Plex Mono, monospace"
                          fontWeight={isEndpoint ? '600' : '400'}
                          fill="#141412"
                        >
                          ${bar.val}B
                        </text>
                        <text
                          x={x + 21}
                          y="175"
                          textAnchor="middle"
                          fontSize="10"
                          fontFamily="IBM Plex Mono, monospace"
                          fill="#55524B"
                        >
                          {bar.yr}
                        </text>
                      </g>
                    );
                  })}
                  <line x1="12" y1="158" x2="448" y2="158" stroke="#141412" strokeWidth="1.2" />
                </svg>
              </div>

              <div className="pt-3 border-t border-[#141412]/15 grid grid-cols-2 gap-3 font-mono text-[11px] tabular-nums">
                <div>
                  <p className="text-[#5C5951]">Grand View Research (AI Agents)</p>
                  <p className="font-semibold text-[#141412] mt-0.5">$7.63B (2025) → $50.31B (2030)</p>
                </div>
                <div>
                  <p className="text-[#5C5951]">E-Paper Display Market (2025)</p>
                  <p className="font-semibold text-[#141412] mt-0.5">$3.04B – $5.96B · 14%+ CAGR</p>
                </div>
              </div>
            </div>

            {/* Right: TAM / SAM / SOM Transparent Estimation Framework */}
            <div className="flex flex-col justify-between">
              <div className="space-y-3">
                {slide.bullets.map((b, idx) => (
                  <div
                    key={b.id}
                    className={`p-3.5 rounded-[8px] border ${
                      idx === 0
                        ? 'border-[#141412] bg-[#141412] text-[#F5F4EF]'
                        : idx === 1
                        ? 'border-[#141412]/40 bg-[#EFECE5] text-[#141412]'
                        : 'border-[#141412]/25 border-dashed bg-[#F7F6F1] text-[#141412]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-[14.5px] font-bold">{b.label}</h3>
                      {b.tag && (
                        <span
                          className={`font-mono text-[10px] ${
                            idx === 0 ? 'text-[#D6D3CB]' : 'text-[#55524B]'
                          }`}
                        >
                          [{b.tag}]
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1 text-[12.5px] leading-[1.45] ${
                        idx === 0 ? 'text-[#E3E1DA]' : 'text-[#42403B]'
                      }`}
                    >
                      {b.detail}
                    </p>
                  </div>
                ))}
              </div>

              {slide.calloutText && (
                <div className="p-3.5 rounded-[8px] border border-[#141412]/25 bg-[#F2F0E9]">
                  <p className="font-mono text-[10.5px] font-semibold uppercase text-[#141412]">
                    {slide.calloutTitle}
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#3F3D38]">
                    {slide.calloutText}
                  </p>
                </div>
              )}
            </div>
          </div>
        );

      case 'competition':
        return (
          <div className="flex-1 flex flex-col justify-between pt-2">
            {/* Structured Comparison Matrix */}
            <div className="rounded-[10px] border border-[#141412] overflow-hidden bg-[#FAF9F5]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#141412] text-[#F5F4EF] font-mono text-[11px]">
                    <th className="py-2.5 px-3.5 font-semibold">Capability / Dimension</th>
                    <th className="py-2.5 px-3 font-bold bg-[#2B2A26]">Dristi (Proposed)</th>
                    <th className="py-2.5 px-3 font-medium">TRMNL</th>
                    <th className="py-2.5 px-3 font-medium">Smart Displays</th>
                    <th className="py-2.5 px-3 font-medium">Tablets / Phones</th>
                    <th className="py-2.5 px-3 font-medium">Laptop Dashboards</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141412]/15 text-[12.5px]">
                  {COMPETITION_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-2.5 px-3.5 font-medium text-[#141412]">{row.feature}</td>
                      <td className="py-2.5 px-3 font-mono font-semibold text-[#141412] bg-[#ECEAE3]">
                        {row.dristi}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[11.5px] text-[#45433D]">
                        {row.trmnl}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[11.5px] text-[#5C5951]">
                        {row.smartDisplay}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[11.5px] text-[#5C5951]">
                        {row.tablet}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[11.5px] text-[#5C5951]">
                        {row.laptop}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              {slide.bullets.map((b) => (
                <div key={b.id} className="p-3.5 rounded-[8px] border border-[#141412]/20 bg-[#F4F2EC]">
                  <h3 className="font-display text-[13.5px] font-bold text-[#141412]">{b.label}</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#47453F]">{b.detail}</p>
                </div>
              ))}
            </div>
            <p className="font-mono text-[10px] text-[#66635B] mt-1">
              *6–8 month battery life is a target engineering specification requiring hardware validation. No exclusivity is claimed for general E-Ink or open plugin capabilities.
            </p>
          </div>
        );

      case 'customers':
        return (
          <div className="flex-1 grid grid-cols-[0.88fr_1.12fr] gap-7 items-stretch pt-2">
            {/* Left: Beachhead Wedge Diagram */}
            <div className="p-5 rounded-[10px] border border-[#141412]/25 bg-[#F5F3ED] flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5A5750]">
                  Sequenced Adoption Wedge
                </p>
                <div className="mt-4 space-y-2.5">
                  <div className="p-4 rounded-[6px] bg-[#141412] text-[#F5F4EF]">
                    <p className="font-mono text-[10px] text-[#C8C5BC]">PHASE 1 BEACHHEAD</p>
                    <p className="font-display text-[16px] font-bold mt-0.5">
                      AI Agent Builders & Startup Founders
                    </p>
                    <p className="text-[12px] text-[#DDDAD2] mt-1">
                      Acute multi-agent visibility gap · Highest technical fluency & early WTP
                    </p>
                  </div>
                  <div className="p-3.5 rounded-[6px] border border-[#141412] bg-[#EAE7DF] text-[#141412]">
                    <p className="font-mono text-[10px] text-[#55524B]">PHASE 2 EXPANSION</p>
                    <p className="font-display text-[15px] font-bold mt-0.5">
                      Automation-Led SMB Owners & Freelancers
                    </p>
                    <p className="text-[12px] text-[#46443E] mt-0.5">
                      One-glance revenue, leads & tasks without BI overhead
                    </p>
                  </div>
                  <div className="p-3.5 rounded-[6px] border border-[#141412]/35 bg-[#FAF9F5] text-[#141412]">
                    <p className="font-mono text-[10px] text-[#66635B]">PHASE 3 B2B SCALE</p>
                    <p className="font-display text-[15px] font-bold mt-0.5">
                      Engineering, GTM & Operations Teams
                    </p>
                    <p className="text-[12px] text-[#4C4942] mt-0.5">
                      Multi-unit office & desk fleets with shared workflow telemetry
                    </p>
                  </div>
                </div>
              </div>

              {slide.calloutText && (
                <p className="text-[12px] leading-[1.45] text-[#3B3934] pt-3 border-t border-[#141412]/15">
                  <strong className="text-[#141412]">{slide.calloutTitle}:</strong> {slide.calloutText}
                </p>
              )}
            </div>

            {/* Right: Detailed Segment Cards */}
            <div className="grid grid-cols-1 gap-3">
              {slide.bullets.map((b) => (
                <div
                  key={b.id}
                  className="p-3.5 rounded-[8px] border border-[#141412]/20 bg-[#F9F8F4] flex flex-col justify-center"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[15px] font-bold text-[#141412]">{b.label}</h3>
                    {b.tag && (
                      <span className="font-mono text-[10.5px] font-semibold text-[#141412] underline underline-offset-2 shrink-0">
                        {b.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[13px] leading-[1.48] text-[#47453F]">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'business-model':
        return (
          <div className="flex-1 flex flex-col justify-between pt-2">
            <div className="grid grid-cols-3 gap-5 flex-1">
              {slide.bullets.map((b, idx) => {
                const featured = idx === 1;
                const priceLines = [
                  { inr: '₹7,999 – ₹9,999', usd: '$119 – $139', cadence: 'One-Time Hardware' },
                  { inr: '₹399 – ₹699 / mo', usd: '$6 – $10 / mo', cadence: 'Optional Cloud SaaS' },
                  { inr: '₹1,499+ / seat / mo', usd: '$19+ / seat / mo', cadence: 'B2B Team Fleet' },
                ][idx] ?? { inr: 'Proposed', usd: 'TBD', cadence: 'Tier' };

                return (
                  <div
                    key={b.id}
                    className={`p-5 rounded-[10px] border flex flex-col justify-between ${
                      featured
                        ? 'bg-[#141412] text-[#F5F4EF] border-[#141412]'
                        : 'bg-[#F6F5F0] text-[#141412] border-[#141412]/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10.5px]">
                        <span className={featured ? 'text-[#C8C5BC]' : 'text-[#5E5B53]'}>
                          {priceLines.cadence}
                        </span>
                        <span className={featured ? 'text-[#F5F4EF]' : 'text-[#141412]'}>
                          [Proposed]
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-[17px] font-bold">{b.label}</h3>
                      <div className="mt-3 pt-3 border-t border-current/15 font-mono tabular-nums">
                        <p className="text-[22px] font-semibold leading-tight">{priceLines.inr}</p>
                        <p
                          className={`text-[12px] mt-0.5 ${
                            featured ? 'text-[#C8C5BC]' : 'text-[#5A5750]'
                          }`}
                        >
                          Global Equivalent: {priceLines.usd}
                        </p>
                      </div>
                      <p
                        className={`mt-3 text-[13px] leading-[1.5] ${
                          featured ? 'text-[#E1DFD8]' : 'text-[#47453F]'
                        }`}
                      >
                        {b.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {slide.calloutText && (
              <div className="mt-4 p-4 rounded-[8px] border border-[#141412]/25 bg-[#EFECE5] flex items-baseline gap-5">
                <span className="font-mono text-[11px] font-semibold uppercase text-[#141412] shrink-0">
                  {slide.calloutTitle}
                </span>
                <p className="text-[13px] leading-[1.48] text-[#2F2E2A]">{slide.calloutText}</p>
              </div>
            )}
          </div>
        );

      case 'roadmap':
        return (
          <div className="flex-1 flex flex-col justify-between pt-3">
            <div className="grid grid-cols-5 gap-3.5 flex-1 items-stretch">
              {slide.bullets.map((b, idx) => {
                const active = idx === 0;
                return (
                  <div
                    key={b.id}
                    className={`p-4 rounded-[8px] border flex flex-col justify-between ${
                      active
                        ? 'bg-[#141412] text-[#F5F4EF] border-[#141412]'
                        : 'bg-[#F6F5F0] text-[#141412] border-[#141412]/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10.5px]">
                        <span className={active ? 'text-[#D3D1C9]' : 'text-[#5E5B53]'}>
                          0{idx + 1}
                        </span>
                        {b.tag && (
                          <span className="font-semibold underline underline-offset-2">
                            {b.tag}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2.5 font-display text-[14.5px] font-bold leading-snug">
                        {b.label}
                      </h3>
                      <p
                        className={`mt-2.5 text-[12.5px] leading-[1.48] ${
                          active ? 'text-[#E0DED7]' : 'text-[#4A4842]'
                        }`}
                      >
                        {b.detail}
                      </p>
                    </div>
                    <div
                      className={`mt-4 pt-2.5 border-t font-mono text-[10px] ${
                        active
                          ? 'border-white/20 text-[#D6D4CC]'
                          : 'border-[#141412]/15 text-[#5E5B53]'
                      }`}
                    >
                      {idx === 0
                        ? 'Gate: 100+ User Interviews'
                        : idx === 1
                        ? 'Gate: Battery Curve Proof'
                        : idx === 2
                        ? 'Gate: 10+ Agent Connectors'
                        : idx === 3
                        ? 'Gate: Pre-Order & Certs'
                        : 'Gate: D2C + B2B Delivery'}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-[#141412]/20 flex items-center justify-between font-mono text-[11px] text-[#4C4942]">
              <span>Software Validation First</span>
              <span>→</span>
              <span>Hardware EVT & Battery Verification</span>
              <span>→</span>
              <span>Demand-Gated Pilot Tooling</span>
              <span>→</span>
              <span>Commercial Scale</span>
            </div>
          </div>
        );

      case 'gtm':
        return (
          <div className="flex-1 flex flex-col justify-between pt-2">
            <div className="grid grid-cols-2 gap-4 flex-1">
              {slide.bullets.map((b, idx) => (
                <div
                  key={b.id}
                  className="p-4 rounded-[10px] border border-[#141412]/25 bg-[#F6F5F0] flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#5E5B53] tabular-nums">
                      STAGE 0{idx + 1}
                    </span>
                    <h3 className="mt-1 font-display text-[17px] font-bold text-[#141412]">
                      {b.label}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#45433D]">
                      {b.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {slide.calloutText && (
              <div className="mt-4 p-4 rounded-[8px] bg-[#141412] text-[#F5F4EF] flex items-center justify-between gap-6">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#C8C5BC]">
                    {slide.calloutTitle}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-[1.48] text-[#ECEAE3]">
                    {slide.calloutText}
                  </p>
                </div>
              </div>
            )}
          </div>
        );

      case 'financials':
        return (
          <div className="flex-1 grid grid-cols-[0.95fr_1.05fr] gap-7 items-stretch pt-2">
            {/* Left: Illustrative Use of Funds & Margin Structure */}
            <div className="p-4 rounded-[10px] border border-[#141412]/25 bg-[#F7F6F1] flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-[15px] font-bold text-[#141412]">
                    Illustrative Use of Funds Allocation
                  </h3>
                  <span className="font-mono text-[10px] text-[#5A5750]">[Illustrative]</span>
                </div>

                {/* Stacked Bar */}
                <div className="mt-3 h-7 w-full rounded-[4px] overflow-hidden flex border border-[#141412]">
                  {USE_OF_FUNDS.map((item) => (
                    <div
                      key={item.label}
                      style={{ width: `${item.pct}%` }}
                      className={item.style}
                      title={`${item.label}: ${item.pct}%`}
                    />
                  ))}
                </div>

                <ul className="mt-4 space-y-2.5">
                  {USE_OF_FUNDS.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-3 text-[12.5px]"
                    >
                      <span className="flex items-center gap-2 text-[#262522]">
                        <span
                          className={`w-3 h-3 rounded-[2px] shrink-0 ${item.style}`}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono font-semibold text-[#141412] tabular-nums">
                        {item.pct}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#141412]/15">
                <p className="font-mono text-[10.5px] uppercase text-[#5A5750]">
                  Capital Sizing Formula (No Arbitrary Ask)
                </p>
                <p className="mt-1 font-mono text-[11.5px] text-[#141412] leading-relaxed">
                  Seed Target = (12–15m Core Team Burn) + (EVT/DVT + Tooling Bids) + (Compliance + Pilot Working Capital)
                </p>
              </div>
            </div>

            {/* Right: Financial Assumptions & Validation Checklist */}
            <div className="flex flex-col justify-between">
              <ul className="space-y-3">
                {slide.bullets.map((b) => (
                  <li
                    key={b.id}
                    className="p-3.5 rounded-[8px] border border-[#141412]/20 bg-[#F9F8F4]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-[14.5px] font-bold text-[#141412]">
                        {b.label}
                      </h3>
                      {b.tag && (
                        <span className="font-mono text-[10px] text-[#55524B]">[{b.tag}]</span>
                      )}
                    </div>
                    <p className="mt-1 text-[12.5px] leading-[1.48] text-[#45433D]">{b.detail}</p>
                  </li>
                ))}
              </ul>

              <div className="p-3.5 rounded-[8px] border border-dashed border-[#141412]/45 bg-[#EFECE5] text-[12px] text-[#2F2E2A]">
                <strong className="font-mono text-[10.5px] uppercase text-[#141412]">
                  Requires Validation Before Finalizing Financial Plan:{' '}
                </strong>
                EMS BOM quotes at 500–2,000 unit MOQs, enclosure mold bids, CAC via paid waitlist tests, and Pro SaaS retention.
              </div>
            </div>
          </div>
        );

      case 'vision':
        return (
          <div className="flex-1 grid grid-cols-[1.12fr_0.88fr] gap-8 items-center">
            <div className="flex flex-col justify-between h-full py-3">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <TricolourHairline />
                  <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#B8B4AA]">
                    {slide.kicker}
                  </span>
                </div>
                <h1 className="font-display text-[44px] font-bold leading-[1.1] tracking-[-0.03em] text-[#FAF9F5] text-balance">
                  {slide.title}
                </h1>
                <p className="mt-5 text-[16.5px] leading-[1.6] text-[#D7D4CC]">
                  {slide.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15">
                {slide.bullets.map((b) => (
                  <div key={b.id}>
                    <p className="font-display text-[15px] font-bold text-[#FAF9F5]">{b.label}</p>
                    <p className="mt-1 text-[12px] leading-[1.45] text-[#C2BEB4]">{b.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 h-full justify-center">
              <div className="h-[340px] rounded-[12px] overflow-hidden border border-white/15">
                <ResilientImage
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              {slide.calloutText && (
                <div className="p-4 rounded-[8px] border border-white/20 bg-white/[0.06] flex items-center justify-between gap-4">
                  <p className="text-[12.5px] leading-[1.45] text-[#E4E1D9]">
                    {slide.calloutText}
                  </p>
                  {onOpenLiveDevice && (
                    <button
                      type="button"
                      onClick={onOpenLiveDevice}
                      className="px-3.5 py-2 text-[11.5px] font-semibold bg-[#FAF9F5] text-[#141412] rounded-[6px] hover:bg-[#E7E4DC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Try Live Device
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <section
      data-testid={`pitch-slide-${slide.id}`}
      aria-label={`Slide ${slide.number}: ${slide.title}`}
      className={`w-[1200px] h-[675px] flex flex-col justify-between p-10 select-text ${
        isDark ? 'bg-[#141412] text-[#FAF9F5]' : 'bg-[#FAF9F5] text-[#141412]'
      }`}
    >
      {/* Standard Editorial Slide Header (omitted on full-bleed cover/vision) */}
      {slide.layout !== 'cover' && slide.layout !== 'vision' && (
        <header className="pb-3 border-b border-[#141412]/20 shrink-0">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5C5951]">
              {slide.kicker}
            </span>
            <span className="font-mono text-[11px] text-[#55524B]">
              {slide.epistemicNote}
            </span>
          </div>
          <h2 className="mt-1.5 font-display text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#141412] text-balance">
            {slide.title}
          </h2>
          <p className="mt-1 text-[14px] leading-[1.45] text-[#4C4942] max-w-[980px]">
            {slide.subtitle}
          </p>
        </header>
      )}

      {/* Main Slide Body */}
      <div className="flex-1 flex flex-col overflow-hidden">{renderBody()}</div>

      {/* Consistent Editorial Slide Footer */}
      <footer
        className={`pt-3 mt-3 border-t flex items-center justify-between gap-4 text-[10.5px] font-mono shrink-0 ${
          isDark
            ? 'border-white/15 text-[#B5B1A7]'
            : 'border-[#141412]/15 text-[#5E5B53]'
        }`}
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <TricolourHairline />
          <span className="font-display font-bold tracking-[0.18em] uppercase text-[10.5px]">
            DRISTI
          </span>
          <span aria-hidden="true">·</span>
          <span>India’s AI-Powered E-Ink Smart Dashboard</span>
        </div>

        {slide.citation && (
          <p className="truncate max-w-[600px] text-[9.5px] opacity-85">
            {slide.citation}
          </p>
        )}

        <span className="tabular-nums shrink-0 font-semibold">
          {slideNum} / {totalNum}
        </span>
      </footer>
    </section>
  );
}
