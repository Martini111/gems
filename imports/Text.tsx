import svgPaths from "./svg-hxrmsnq1qp";
import imgText from "figma:asset/a5e2b0841854df6ba4974434ab810e04df7c1299.png";

function Play() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Play">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g clipPath="url(#clip0_47_3039)" id="Play">
          <g id="Vector"></g>
          <path d={svgPaths.p31242400} id="Vector_2" stroke="var(--stroke-0, #FFA8A8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_47_3039">
            <rect fill="white" height="32" width="32" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame149() {
  return (
    <div className="relative shrink-0 w-[204px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[12px] items-center relative w-[204px]">
        <Play />
        <p className="-webkit-box css-5y4wo6 font-['EB_Garamond:Regular',_sans-serif] font-normal leading-[24px] min-w-full overflow-ellipsis overflow-hidden relative shrink-0 text-[20px] text-center text-white" style={{ width: "min-content" }}>{`Video title `}</p>
      </div>
    </div>
  );
}

export default function Text() {
  return (
    <div className="relative rounded-[1000px] size-full" data-name="text">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[1000px]">
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-[1000px] size-full" src={imgText} />
        <div className="absolute bg-[rgba(14,16,16,0.9)] inset-0 rounded-[1000px]" />
      </div>
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-center justify-center overflow-clip px-[17px] py-[21px] relative size-full">
          <Frame149 />
          <p className="font-['IBM_Plex_Sans:Regular',_sans-serif] leading-[20px] not-italic relative shrink-0 text-[#778888] text-[14px] text-center text-nowrap whitespace-pre">1:03 AM, Sep 2025</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[1000px]" />
    </div>
  );
}