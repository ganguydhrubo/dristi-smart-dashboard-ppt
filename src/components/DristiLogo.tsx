interface DristiLogoProps {
  variant?: 'header' | 'bezel';
}

export function DristiLogo({ variant = 'header' }: DristiLogoProps) {
  if (variant === 'bezel') {
    return (
      <div
        className="inline-flex items-center gap-2.5 select-none"
        aria-label="Dristi Hardware Mark"
      >
        {/* Subtle Indian Tricolour Geometric Micro-Emblem */}
        <span
          className="inline-flex flex-col gap-[2px] opacity-85"
          aria-hidden="true"
        >
          <span className="block w-3.5 h-[2px] rounded-[0.5px] bg-[#E8832A]" />
          <span className="block w-3.5 h-[2px] rounded-[0.5px] bg-[#FCFBF7] ring-[0.5px] ring-[#C8C3B8]" />
          <span className="block w-3.5 h-[2px] rounded-[0.5px] bg-[#167A34]" />
        </span>
        <span className="font-display text-[13px] font-bold tracking-[0.28em] text-[#4C4942] uppercase">
          DRISTI
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className="inline-flex flex-col gap-[2.5px]"
        aria-hidden="true"
      >
        <span className="block w-4 h-[2.5px] rounded-[1px] bg-[#E8832A]" />
        <span className="block w-4 h-[2.5px] rounded-[1px] bg-[#FFFFFF] ring-[0.5px] ring-[#B8B4A9]" />
        <span className="block w-4 h-[2.5px] rounded-[1px] bg-[#167A34]" />
      </span>
      <span className="font-display text-[18px] font-bold tracking-[-0.02em] text-[#181816]">
        Dristi
      </span>
    </div>
  );
}
