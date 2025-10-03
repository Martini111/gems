import svgPaths from "./svg-am3p6wr8o9";

function Frame149() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-center w-full">
      <p className="font-['Instrument_Serif:Regular',_sans-serif] leading-[32px] relative shrink-0 text-[#e5e3de] text-[32px] text-nowrap tracking-[0.5px] uppercase whitespace-pre">Personal</p>
      <p className="font-['IBM_Plex_Sans:Regular',_sans-serif] leading-[24px] min-w-full opacity-40 relative shrink-0 text-[18px] text-white" style={{ width: "min-content" }}>{`Short AI description `}</p>
    </div>
  );
}

function MagnifyingGlass() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="MagnifyingGlass">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_47_3105)" id="MagnifyingGlass">
          <g id="Vector"></g>
          <g id="Group 1">
            <path d={svgPaths.p257a7e00} id="Polygon 1" stroke="var(--stroke-0, #E5E3DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
            <circle cx="8" cy="8.5" id="Ellipse 2" r="1.82" stroke="var(--stroke-0, #E5E3DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_47_3105">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame150() {
  return (
    <div className="bg-[#181b1b] box-border content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#242929] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <MagnifyingGlass />
      <p className="font-['IBM_Plex_Sans:Medium',_sans-serif] leading-[24px] not-italic relative shrink-0 text-[#e5e3de] text-[16px] text-center text-nowrap whitespace-pre">Settings</p>
    </div>
  );
}

export default function Frame151() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center relative size-full">
      <Frame149 />
      <Frame150 />
    </div>
  );
}