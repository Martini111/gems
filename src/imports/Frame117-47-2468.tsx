import svgPaths from "./svg-no7txxhwel";

function Frame160() {
  return <div className="bg-[rgba(255,255,255,0.2)] h-[5px] shrink-0 w-px" />;
}

function Frame191() {
  return <div className="bg-white h-[12px] shrink-0 w-px" />;
}

function Frame192() {
  return (
    <div className="absolute bottom-0 content-stretch flex gap-[12px] items-center left-[-207px]">
      {[...Array(31).keys()].map((_, i) => (
        <Frame160 key={i} />
      ))}
      <Frame191 />
    </div>
  );
}

function Frame113() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[32px] items-center justify-center pb-[20px] pt-[8px] px-[16px] relative w-full">
          <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Today</p>
          <Frame192 />
        </div>
      </div>
    </div>
  );
}

function CirclesThree() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="CirclesThree">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_34_90)" id="CirclesThree">
          <g id="Vector"></g>
          <path d={svgPaths.p1c037b00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p1f2d300} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p9bd0b00} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_34_90">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#6538ee] box-border content-stretch flex gap-[4px] items-center justify-center p-[8px] relative rounded-[16px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <CirclesThree />
    </div>
  );
}

function Frame136() {
  return (
    <div className="box-border content-stretch flex gap-[4px] items-center p-[6px] relative rounded-[20px] shrink-0">
      <Frame3 />
    </div>
  );
}

function Plus() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Plus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_32_565)" id="Plus">
          <g id="Vector"></g>
          <path d="M3.125 10H16.875" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M10 3.125V16.875" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_32_565">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-start min-h-px min-w-px relative shrink-0">
      <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] opacity-75 relative shrink-0 text-[#d6dbdb] text-[16px] text-nowrap whitespace-pre">Add your gem...</p>
    </div>
  );
}

function Frame116() {
  return (
    <div className="basis-0 content-stretch flex gap-[12px] grow items-center min-h-px min-w-px relative shrink-0">
      <Plus />
      <div className="flex h-[20px] items-center justify-center relative shrink-0 w-[0px]">
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[20px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 1">
                <line id="Line 4" opacity="0.15" stroke="var(--stroke-0, white)" x2="20" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame14 />
    </div>
  );
}

function Microphone() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Microphone">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_32_549)" id="Microphone">
          <g id="Vector"></g>
          <path d={svgPaths.p14f01730} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M10 15.625V18.75" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d={svgPaths.p1c691a00} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_32_549">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Waveform() {
  return (
    <div className="relative size-[16px]" data-name="Waveform">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_32_555)" id="Waveform">
          <g id="Vector"></g>
          <path d="M3 6V10" id="Vector_2" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M5.5 2V14" id="Vector_3" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M8 4V12" id="Vector_4" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M10.5 6V10" id="Vector_5" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M13 5V11" id="Vector_6" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_32_555">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame38() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[12px] items-center justify-center overflow-clip p-[16px] relative rounded-[20px] size-[32px]">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Waveform />
        </div>
      </div>
    </div>
  );
}

function Frame145() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Microphone />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Frame38 />
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="basis-0 bg-[rgba(7,8,8,0.45)] grow h-[52px] min-h-px min-w-px relative rounded-[36px] shrink-0">
      <div className="flex flex-row items-center justify-center overflow-clip size-full">
        <div className="box-border content-stretch flex gap-[24px] h-[52px] items-center justify-center pl-[16px] pr-[10px] py-[16px] relative w-full">
          <Frame116 />
          <Frame145 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0.5px] border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Frame119() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <Frame136 />
      <Frame9 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="overflow-clip size-full">
        <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-[16px] py-[12px] relative w-full">
          <Frame119 />
        </div>
      </div>
    </div>
  );
}

function HouseSimple() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="HouseSimple">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g clipPath="url(#clip0_32_545)" id="HouseSimple">
          <g id="Vector"></g>
          <path d={svgPaths.p24b11600} id="Vector_2" stroke="var(--stroke-0, #E5E3DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_32_545">
            <rect fill="white" height="28" width="28" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconBase() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="IconBase">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g clipPath="url(#clip0_34_85)" id="IconBase" opacity="0.4">
          <g id="Vector"></g>
          <path d="M5 16H27" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M16 5V27" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_34_85">
            <rect fill="white" height="32" width="32" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function MagnifyingGlass() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="MagnifyingGlass">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g clipPath="url(#clip0_34_80)" id="MagnifyingGlass" opacity="0.4">
          <g id="Vector"></g>
          <path d={svgPaths.p35c21d40} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M21.0713 21.0713L28 28" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_34_80">
            <rect fill="white" height="32" width="32" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function MagnifyingGlass1() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="MagnifyingGlass">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g clipPath="url(#clip0_34_75)" id="MagnifyingGlass" opacity="0.4">
          <g id="Vector"></g>
          <path d={svgPaths.p7e46a00} id="Polygon 1" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <circle cx="16" cy="16.5" id="Ellipse 2" r="3.5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_34_75">
            <rect fill="white" height="32" width="32" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame148() {
  return (
    <div className="content-stretch flex gap-[40px] items-center relative shrink-0">
      <HouseSimple />
      <IconBase />
      <MagnifyingGlass />
      <MagnifyingGlass1 />
    </div>
  );
}

function Frame112() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[32px] items-center justify-center px-[16px] py-[12px] relative w-full">
          <Frame148 />
        </div>
      </div>
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="h-[34px] relative shrink-0 w-full" data-name="Home Indicator">
      <div className="absolute bottom-[8px] flex h-[5px] items-center justify-center translate-x-[-50%] w-[144px]" style={{ left: "calc(50% + 0.5px)" }}>
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="bg-white h-[5px] rounded-[100px] w-[144px]" data-name="Home Indicator" />
        </div>
      </div>
    </div>
  );
}

function Frame118() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame113 />
      <Frame42 />
      <Frame112 />
      <HomeIndicator />
    </div>
  );
}

export default function Frame117() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(7,8,8,0)] gap-[12px] items-center relative size-full to-[#6538ee] to-[78.342%]">
      <Frame118 />
    </div>
  );
}