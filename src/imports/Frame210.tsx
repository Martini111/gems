import svgPaths from "./svg-prrurmamlu";

function DaySplitter() {
  return (
    <div className="relative rounded-[100px] size-full" data-name="day-splitter">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[5px] items-center justify-center overflow-clip px-[17px] py-[21px] relative size-full">
          <div className="flex flex-col font-['EB_Garamond:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#778888] text-[32px] text-center text-nowrap">
            <p className="leading-[24px] whitespace-pre">20</p>
          </div>
          <p className="font-['IBM_Plex_Sans:Regular',_sans-serif] leading-[20px] not-italic relative shrink-0 text-[#778888] text-[14px] text-center text-nowrap whitespace-pre">Sep, 25</p>
          <div className="absolute flex h-[154.856px] items-center justify-center translate-x-[-50%] translate-y-[-50%] w-[154.856px]" style={{ top: "calc(50% + 0.099px)", left: "calc(50% + 0.095px)" }}>
            <div className="flex-none rotate-[45deg]">
              <div className="h-[99px] opacity-30 relative">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[6px] h-[99px] items-center justify-center relative">
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                  <div className="bg-[#778888] h-full shrink-0 w-px" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function Video() {
  return (
    <div className="relative rounded-[100px] size-full" data-name="video">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[5px] items-center justify-center overflow-clip px-[17px] py-[21px] relative size-full">
          <div className="relative shrink-0 size-[36.25px]" data-name="Play">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37 37">
              <g clipPath="url(#clip0_47_2892)" id="Play">
                <g id="Vector"></g>
                <path d={svgPaths.p69d1f00} id="Vector_2" stroke="var(--stroke-0, #FFA8A8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </g>
              <defs>
                <clipPath id="clip0_47_2892">
                  <rect fill="white" height="36.25" width="36.25" />
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

export default function Frame210() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute bg-[#0e1010] left-[140px] rounded-[100px] size-[90.659px] top-[27px]" data-name="video">
        <Video />
      </div>
      <div className="absolute bg-[#181b1b] left-[29px] rounded-[100px] size-[90.659px] top-[27px]" data-name="day-splitter">
        <DaySplitter />
      </div>
    </div>
  );
}