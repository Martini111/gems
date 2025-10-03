import svgPaths from "./svg-wog77s9o0k";
import imgFrame154 from "figma:asset/31a60c48e14ab2409792068b893ad2f89fe32ee0.png";

function DaySplitter() {
  return (
    <div className="relative rounded-[100px] size-full" data-name="day-splitter">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[5px] items-center justify-center overflow-clip px-[18px] py-[22px] relative size-full text-center text-nowrap">
          <div className="flex flex-col font-['EB_Garamond:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6538ee] text-[32px]">
            <p className="leading-[24px] text-nowrap whitespace-pre">20</p>
          </div>
          <p className="font-['IBM_Plex_Sans:Regular',_sans-serif] leading-[20px] not-italic relative shrink-0 text-[#778888] text-[14px] whitespace-pre">Sep, 25</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function Frame154() {
  return (
    <div className="relative rounded-[100px] shrink-0 size-[91px]">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid box-border inset-0 max-w-none object-50%-50% object-contain pointer-events-none rounded-[100px] size-full" src={imgFrame154} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[91px]" />
    </div>
  );
}

function IconBase() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="IconBase">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_72_3270)" id="IconBase">
          <g id="Vector"></g>
          <path d={svgPaths.p17703200} id="Vector_2" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p1607b70} id="Vector_3" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
        <defs>
          <clipPath id="clip0_72_3270">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Link() {
  return (
    <div className="absolute bg-[#fffa6c] right-[-8.34px] rounded-[100px] size-[40px] top-[-8px]" data-name="link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[5px] items-center justify-center overflow-clip px-[16px] py-[20px] relative size-[40px]">
        <IconBase />
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="absolute bg-[#0e1010] box-border content-stretch flex gap-[5px] items-center justify-center left-0 px-[17px] py-[21px] rounded-[100px] size-[90.659px] top-0" data-name="link">
      <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <Frame154 />
      <Link />
    </div>
  );
}

function IconBase1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="IconBase">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_72_3256)" id="IconBase">
          <g id="Vector"></g>
          <path d="M10 4.375V15.625" id="Vector_2" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p2659f800} id="Vector_3" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M7.49998 15.625H12.5" id="Vector_4" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
        <defs>
          <clipPath id="clip0_72_3256">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Link2() {
  return (
    <div className="absolute bg-[#c2fd64] right-[-8.54px] rounded-[100px] size-[40px] top-[-8px]" data-name="link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[5px] items-center justify-center overflow-clip px-[16px] py-[20px] relative size-[40px]">
        <IconBase1 />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="absolute bg-[#0e1010] box-border content-stretch flex gap-[5px] items-center justify-center left-[276px] p-[9px] rounded-[32px] size-[90.46px] top-px" data-name="text">
      <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <p className="-webkit-box basis-0 bg-clip-text bg-gradient-to-b css-gptlvh font-['IBM_Plex_Sans:Medium',_sans-serif] from-[#e5e3de] grow leading-[16px] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[13px] text-center to-[rgba(229,227,222,0)]" style={{ WebkitTextFillColor: "transparent" }}>
        Note: Meeting scheduled for September 25.
      </p>
      <Link2 />
    </div>
  );
}

function Waveform() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Waveform">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_72_3262)" id="Waveform">
          <g id="Vector"></g>
          <path d="M3.75 7.5V12.5" id="Vector_2" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.875 2.5V17.5" id="Vector_3" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M10 5V15" id="Vector_4" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M13.125 7.5V12.5" id="Vector_5" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M16.25 6.25V13.75" id="Vector_6" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
        <defs>
          <clipPath id="clip0_72_3262">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Link3() {
  return (
    <div className="absolute bg-[#ff925a] right-[-8.54px] rounded-[100px] size-[40px] top-[-8px]" data-name="link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[5px] items-center justify-center overflow-clip px-[16px] py-[20px] relative size-[40px]">
        <Waveform />
      </div>
    </div>
  );
}

function VoiceNote() {
  return (
    <div className="absolute bg-[#0e1010] box-border content-stretch flex gap-[5px] items-center justify-center left-[423px] p-[9px] rounded-[32px] size-[90.46px] top-px" data-name="voice-note">
      <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <p className="-webkit-box basis-0 bg-clip-text bg-gradient-to-b css-gptlvh font-['IBM_Plex_Sans:Medium',_sans-serif] from-[#e5e3de] grow leading-[16px] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[13px] text-center to-[rgba(229,227,222,0)]" style={{ WebkitTextFillColor: "transparent" }}>{`Hey team, just a quick heads up! We've got a meeting lined up for the 25th of September. Make sure to mark your calendars!`}</p>
      <Link3 />
    </div>
  );
}

export default function Frame5() {
  return (
    <div className="relative size-full">
      <Link1 />
      <div className="absolute left-[138px] rounded-[100px] size-[90.659px] top-0" data-name="day-splitter">
        <DaySplitter />
      </div>
      <Text />
      <VoiceNote />
    </div>
  );
}