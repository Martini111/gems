import svgPaths from "./svg-z2dk69yyw5";
import imgVideo from "figma:asset/a5e2b0841854df6ba4974434ab810e04df7c1299.png";

function DaySplitter() {
  return (
    <div className="relative rounded-[100px] size-full" data-name="day-splitter">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[5px] items-center justify-center overflow-clip px-[16px] py-[20px] relative size-full text-center text-nowrap text-white">
          <div className="flex flex-col font-['EB_Garamond:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[32px]">
            <p className="leading-[24px] text-nowrap whitespace-pre">20</p>
          </div>
          <p className="font-['IBM_Plex_Sans:Regular',_sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] whitespace-pre">Sep, 25</p>
        </div>
      </div>
    </div>
  );
}

function Video() {
  return (
    <div className="relative rounded-[100px] size-full" data-name="video">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[100px]">
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-[100px] size-full" src={imgVideo} />
        <div className="absolute bg-[rgba(14,16,16,0.4)] inset-0 rounded-[100px]" />
      </div>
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
      <div className="absolute left-[140px] rounded-[100px] size-[90.659px] top-[27px]" data-name="video">
        <Video />
      </div>
      <div className="absolute bg-[#6538ee] box-border content-stretch flex flex-col gap-[5px] items-center justify-center left-[29px] overflow-clip px-[16px] py-[20px] rounded-[100px] size-[90.659px] text-center text-nowrap text-white top-[27px]" data-name="day-splitter">
        <DaySplitter />
      </div>
    </div>
  );
}