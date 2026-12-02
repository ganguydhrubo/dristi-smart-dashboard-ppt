import { useState } from 'react';
import { GTM_BY_TIMEFRAME } from '../../data/seedData';
import type { GtmTimeframe } from '../../types/dristi';

const TIMEFRAMES: GtmTimeframe[] = ['7D', '30D', '90D', 'YTD'];

export function BusinessGtmScreen() {
  const [timeframe, setTimeframe] = useState<GtmTimeframe>('30D');
  const snapshot = GTM_BY_TIMEFRAME[timeframe];

  // Build monochrome SVG line + area chart
  const chartW = 350;
  const chartH = 112;
  const padX = 18;
  const padTop = 12;
  const padBottom = 20;
  const innerW = chartW - padX * 2;
  const innerH = chartH - padTop - padBottom;

  const pts = snapshot.trendPoints.map((pt, i) => {
    const x =
      snapshot.trendPoints.length === 1
        ? padX + innerW / 2
        : padX + (i / (snapshot.trendPoints.length - 1)) * innerW;
    const y = padTop + innerH - (pt.value / 100) * innerH;
    return { ...pt, x, y };
  });

  const linePath = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${(
    padTop + innerH
  ).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`;

  return (
    <div data-testid="screen-business" className="flex-1 flex flex-col p-3.5 overflow-hidden">
      {/* Header + Timeframe Switcher */}
      <div className="flex items-center justify-between pb-2 border-b-[1.5px] border-[#141412]">
        <div>
          <h1 className="font-display text-[14px] font-bold text-[#111110] leading-tight">
            Business & GTM Operations
          </h1>
          <p className="font-mono text-[10px] text-[#52524C]">
            Revenue trajectory · Channel efficiency · Enterprise pipeline
          </p>
        </div>
        <div
          role="group"
          aria-label="GTM Timeframe"
          className="inline-flex border border-[#141412] rounded-[3px] overflow-hidden"
        >
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              aria-pressed={timeframe === tf}
              className={`px-2.5 py-0.5 font-mono text-[10.5px] font-medium cursor-pointer ${
                timeframe === tf
                  ? 'bg-[#141412] text-[#F2F2EC]'
                  : 'text-[#1E1E1B] hover:bg-[#DCDCD3]'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-4 border-b border-[#141412]/30 divide-x divide-[#141412]/20 py-2">
        <div className="pr-3">
          <p className="text-[10px] text-[#55554F]">Monthly Recurring</p>
          <p className="font-mono text-[19px] font-semibold text-[#111110] tabular-nums leading-tight mt-0.5">
            {snapshot.mrr}
          </p>
          <p className="font-mono text-[10px] text-[#2F2F2B] tabular-nums">
            {snapshot.mrrDelta} ({timeframe})
          </p>
        </div>
        <div className="px-3">
          <p className="text-[10px] text-[#55554F]">Active Pipeline</p>
          <p className="font-mono text-[19px] font-semibold text-[#111110] tabular-nums leading-tight mt-0.5">
            {snapshot.pipeline}
          </p>
          <p className="font-mono text-[10px] text-[#2F2F2B] tabular-nums">
            {snapshot.pipelineDelta} qualified
          </p>
        </div>
        <div className="px-3">
          <p className="text-[10px] text-[#55554F]">Net Retention</p>
          <p className="font-mono text-[19px] font-semibold text-[#111110] tabular-nums leading-tight mt-0.5">
            {snapshot.ndr}
          </p>
          <p className="font-mono text-[10px] text-[#2F2F2B] tabular-nums">
            {snapshot.ndrDelta} expansion
          </p>
        </div>
        <div className="pl-3">
          <p className="text-[10px] text-[#55554F]">Runway · Win Rate</p>
          <p className="font-mono text-[19px] font-semibold text-[#111110] tabular-nums leading-tight mt-0.5">
            {snapshot.runway}
          </p>
          <p className="font-mono text-[10px] text-[#2F2F2B] tabular-nums">
            Conv {snapshot.conversionRate}
          </p>
        </div>
      </div>

      {/* Bottom 2-Column Analytical Split */}
      <div className="flex-1 grid grid-cols-[1.05fr_1fr] gap-4 pt-2.5 overflow-hidden">
        {/* Left: Monochrome SVG Growth Trajectory + Top Deals */}
        <div className="flex flex-col justify-between overflow-hidden">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display text-[11.5px] font-bold text-[#111110]">
                Pipeline Velocity Index ({timeframe})
              </h2>
              <span className="font-mono text-[9.5px] text-[#5A5A54]">Indexed 0–100</span>
            </div>
            <div className="border border-[#141412]/30 rounded-[3px] bg-[#F1F1EB] px-1 pt-1">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-[108px]"
                role="img"
                aria-label={`Pipeline velocity chart for ${timeframe}`}
              >
                <defs>
                  <pattern
                    id="einkDots"
                    width="5"
                    height="5"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="1.5" cy="1.5" r="0.7" fill="#141412" fillOpacity="0.22" />
                  </pattern>
                </defs>
                {/* Horizontal grid hairlines */}
                {[0.25, 0.5, 0.75, 1].map((frac) => {
                  const y = padTop + innerH * frac;
                  return (
                    <line
                      key={frac}
                      x1={padX}
                      x2={chartW - padX}
                      y1={y}
                      y2={y}
                      stroke="#141412"
                      strokeOpacity="0.14"
                      strokeDasharray="2 3"
                    />
                  );
                })}
                <path d={areaPath} fill="url(#einkDots)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#141412"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {pts.map((p) => (
                  <g key={p.label}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="3"
                      fill="#EFEFE9"
                      stroke="#141412"
                      strokeWidth="1.8"
                    />
                    <text
                      x={p.x}
                      y={chartH - 5}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#42423D"
                    >
                      {p.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="mt-2">
            <h2 className="font-display text-[11.5px] font-bold text-[#111110] mb-1">
              Closing This Month
            </h2>
            <ul className="divide-y divide-[#141412]/15">
              {snapshot.topDeals.map((deal) => (
                <li
                  key={deal.account}
                  className="py-1 flex items-center justify-between text-[10.5px] gap-2"
                >
                  <span className="font-medium text-[#141412] truncate">{deal.account}</span>
                  <span className="font-mono text-[9.5px] text-[#55554F] shrink-0">
                    {deal.stage}
                  </span>
                  <span className="font-mono font-semibold text-[#111110] tabular-nums shrink-0">
                    {deal.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Channel Conversion Table */}
        <div className="flex flex-col border-l border-[#141412]/25 pl-4 overflow-hidden">
          <div className="flex items-center justify-between mb-1.5">
            <h2 className="font-display text-[11.5px] font-bold text-[#111110]">
              Acquisition Channels
            </h2>
            <span className="font-mono text-[9.5px] text-[#5A5A54]">Attributed ARR</span>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#141412] font-mono text-[9.5px] text-[#4A4A45]">
                <th className="py-1 font-medium">Channel</th>
                <th className="py-1 text-right font-medium">Leads</th>
                <th className="py-1 text-right font-medium">Conv</th>
                <th className="py-1 text-right font-medium">ARR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141412]/15 text-[11px]">
              {snapshot.channels.map((ch) => (
                <tr key={ch.name}>
                  <td className="py-2 font-medium text-[#141412] pr-2">{ch.name}</td>
                  <td className="py-2 text-right font-mono tabular-nums text-[#363632]">
                    {ch.leads}
                  </td>
                  <td className="py-2 text-right font-mono tabular-nums text-[#363632]">
                    {ch.conversion}
                  </td>
                  <td className="py-2 text-right font-mono font-semibold tabular-nums text-[#111110]">
                    {ch.arr}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-auto pt-2 border-t border-[#141412]/20 flex items-center justify-between text-[10px] font-mono text-[#4A4A44]">
            <span>CAC Payback: 6.4 mo</span>
            <span>Avg ACV: ₹3.8L</span>
          </div>
        </div>
      </div>
    </div>
  );
}
