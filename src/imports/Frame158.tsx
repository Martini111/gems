import svgPaths from "./svg-tob82ybice";

function Frame159() {
  return <div className="absolute bg-[rgba(255,255,255,0.12)] h-[469px] opacity-0 top-0 translate-x-[-50%] w-px" style={{ left: "calc(50% - 0.5px)" }} />;
}

function ClockCounterClockwise() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="ClockCounterClockwise">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_47_2081)" id="ClockCounterClockwise">
          <g id="Vector"></g>
          <path d="M12 7.5V12L15.75 14.25" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M6.75 9.75H3V6" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p14772400} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_47_2081">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute bg-[rgba(7,8,8,0.45)] box-border content-stretch flex gap-[24px] items-center justify-center left-0 px-[12px] py-[16px] rounded-[36px] size-[40px] top-[429px]">
      <div aria-hidden="true" className="absolute border-[0.5px] border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[36px]" />
      <ClockCounterClockwise />
    </div>
  );
}

export default function Frame158() {
  return (
    <div className="relative size-full">
      <Frame159 />
      <Frame3 />
    </div>
  );
}