import svgPaths from "./svg-34ijoh5rix";

function Time() {
  return (
    <div className="basis-0 box-border content-stretch flex gap-[10px] grow h-[22px] items-center justify-center min-h-px min-w-px pb-0 pt-[2px] px-0 relative shrink-0" data-name="Time">
      <p className="font-['SF_Pro:Semibold',_sans-serif] font-[590] leading-[22px] relative shrink-0 text-[17px] text-center text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        9:41
      </p>
    </div>
  );
}

function Battery() {
  return (
    <div className="h-[13px] relative shrink-0 w-[27.328px]" data-name="Battery">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 13">
        <g id="Battery">
          <rect height="12" id="Border" opacity="0.35" rx="3.8" stroke="var(--stroke-0, white)" width="24" x="0.5" y="0.5" />
          <path d={svgPaths.p3bbd9700} fill="var(--fill-0, white)" id="Cap" opacity="0.4" />
          <rect fill="var(--fill-0, white)" height="9" id="Capacity" rx="2.5" width="21" x="2" y="2" />
        </g>
      </svg>
    </div>
  );
}

function Levels() {
  return (
    <div className="basis-0 box-border content-stretch flex gap-[7px] grow h-[22px] items-center justify-center min-h-px min-w-px pb-0 pt-px px-0 relative shrink-0" data-name="Levels">
      <div className="h-[12.226px] relative shrink-0 w-[19.2px]" data-name="Cellular Connection">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13">
          <path clipRule="evenodd" d={svgPaths.p1e09e400} fill="var(--fill-0, white)" fillRule="evenodd" id="Cellular Connection" />
        </svg>
      </div>
      <div className="h-[12.328px] relative shrink-0 w-[17.142px]" data-name="Wifi">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 13">
          <path clipRule="evenodd" d={svgPaths.p1fac3f80} fill="var(--fill-0, white)" fillRule="evenodd" id="Wifi" />
        </svg>
      </div>
      <Battery />
    </div>
  );
}

function StatusBarIPhone() {
  return (
    <div className="absolute box-border content-stretch flex gap-[154px] items-center justify-center left-0 pb-[19px] pt-[21px] px-[16px] top-0 w-[393px]" data-name="Status bar - iPhone">
      <Time />
      <Levels />
    </div>
  );
}

function TitleAndBodyTextWrapper() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-full" data-name="title-and-body-text-wrapper">
      <div className="font-['Instrument_Serif:Regular',_sans-serif] leading-[32px] relative shrink-0 text-[#e5e3de] text-[32px] tracking-[0.5px] uppercase w-full">
        <p className="mb-0">A very long AI generated</p>
        <p>{`user note title `}</p>
      </div>
      <p className="font-['IBM_Plex_Sans:Regular',_sans-serif] leading-[24px] opacity-40 relative shrink-0 text-[18px] text-white w-full">This is a detailed note crafted by a user, emphasizing the remarkable and distinctive features of our cutting-edge AI technology. The user has taken the time to highlight how our AI stands out in the industry, showcasing its innovative capabilities and the benefits it brings to various applications.|</p>
    </div>
  );
}

function ContentWrapper() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[4px] items-start left-0 px-[24px] py-[16px] top-[87px] w-[393px]" data-name="content-wrapper">
      <TitleAndBodyTextWrapper />
    </div>
  );
}

function X() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="X">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_37_7830)" id="X">
          <g id="Vector"></g>
          <path d="M18.75 5.25L5.25 18.75" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M18.75 18.75L5.25 5.25" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_37_7830">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#96ee38] box-border content-stretch flex gap-[4px] items-center justify-center p-[8px] relative rounded-[16px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <X />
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

function Frame4() {
  return (
    <div className="bg-[rgba(7,8,8,0.45)] box-border content-stretch flex gap-[24px] items-center justify-center p-[8px] relative rounded-[16px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border-[0.5px] border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Plus />
    </div>
  );
}

function Frame136() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[20px] shrink-0">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between p-[6px] relative w-full">
          <Frame3 />
          <Frame4 />
        </div>
      </div>
    </div>
  );
}

function Frame119() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full">
      <Frame136 />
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

function Frame213() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame112 />
      <HomeIndicator />
    </div>
  );
}

function Frame118() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full">
      <Frame42 />
      <Frame213 />
    </div>
  );
}

function Frame117() {
  return (
    <div className="absolute bg-gradient-to-b bottom-0 content-stretch flex flex-col from-[rgba(7,8,8,0)] gap-[12px] h-[430px] items-center left-0 to-[#96ee38] to-[84.116%] w-[393px]">
      <Frame118 />
    </div>
  );
}

function Background() {
  return <div className="absolute inset-0 rounded-[27px]" data-name="Background" style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 255, 255, 0.17) 0%, rgba(255, 255, 255, 0.17) 100%), linear-gradient(90deg, rgba(242, 242, 242, 0.2) 0%, rgba(242, 242, 242, 0.2) 100%), linear-gradient(90deg, rgba(24, 24, 26, 0.5) 0%, rgba(24, 24, 26, 0.5) 100%)" }} />;
}

function AutocompleteSuggestion() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[4.6px] shrink-0" data-name="Autocomplete Suggestion">
      <div className="absolute css-um1bvx flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal inset-0 justify-center leading-[0] overflow-ellipsis overflow-hidden text-[17px] text-center text-nowrap text-white tracking-[-0.43px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="[white-space-collapse:collapse] leading-[22px] overflow-ellipsis overflow-hidden">“The”</p>
      </div>
    </div>
  );
}

function Separator() {
  return (
    <div className="box-border content-stretch flex h-[25px] items-center justify-center px-[2px] py-0 relative shrink-0" data-name="Separator">
      <div className="bg-[#333333] h-full opacity-10 shrink-0 w-px" data-name="Separator" />
    </div>
  );
}

function AutocompleteSuggestion1() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[4.6px] shrink-0" data-name="Autocomplete Suggestion">
      <div className="absolute css-um1bvx flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal inset-0 justify-center leading-[0] overflow-ellipsis overflow-hidden text-[17px] text-center text-nowrap text-white tracking-[-0.43px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="[white-space-collapse:collapse] leading-[22px] overflow-ellipsis overflow-hidden">the</p>
      </div>
    </div>
  );
}

function AutocompleteSuggestion2() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[4.6px] shrink-0" data-name="Autocomplete Suggestion">
      <div className="absolute css-um1bvx flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal inset-0 justify-center leading-[0] overflow-ellipsis overflow-hidden text-[17px] text-center text-nowrap text-white tracking-[-0.43px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="[white-space-collapse:collapse] leading-[22px] overflow-ellipsis overflow-hidden">to</p>
      </div>
    </div>
  );
}

function Autocorrection() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Autocorrection">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[20px] items-center px-[22px] py-0 relative w-full">
          <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
            <AutocompleteSuggestion />
          </div>
          <Separator />
          <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
            <AutocompleteSuggestion1 />
          </div>
          <Separator />
          <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
            <AutocompleteSuggestion2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function AccessoryBar() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip pb-[13px] pt-[8px] px-0 relative shrink-0 w-full" data-name="Accessory Bar">
      <Autocorrection />
    </div>
  );
}

function Key() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.35px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">q</p>
      </div>
    </div>
  );
}

function Key1() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.35px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">w</p>
      </div>
    </div>
  );
}

function Key2() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.35px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">e</p>
      </div>
    </div>
  );
}

function Key3() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.35px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">r</p>
      </div>
    </div>
  );
}

function Key4() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.35px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">t</p>
      </div>
    </div>
  );
}

function Key5() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.35px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">y</p>
      </div>
    </div>
  );
}

function Key6() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.35px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">u</p>
      </div>
    </div>
  );
}

function Key7() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.35px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">i</p>
      </div>
    </div>
  );
}

function Key8() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.35px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">o</p>
      </div>
    </div>
  );
}

function Key9() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.35px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">p</p>
      </div>
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex gap-[6.5px] items-center justify-center relative shrink-0 w-full" data-name="Row 1">
      <Key />
      <Key1 />
      <Key2 />
      <Key3 />
      <Key4 />
      <Key5 />
      <Key6 />
      <Key7 />
      <Key8 />
      <Key9 />
    </div>
  );
}

function Key10() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.11px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.89px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">a</p>
      </div>
    </div>
  );
}

function Key11() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.11px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.89px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">s</p>
      </div>
    </div>
  );
}

function Key12() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.11px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.89px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">d</p>
      </div>
    </div>
  );
}

function Key13() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.11px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.89px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">f</p>
      </div>
    </div>
  );
}

function Key14() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.11px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.89px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">g</p>
      </div>
    </div>
  );
}

function Key15() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.11px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.89px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">h</p>
      </div>
    </div>
  );
}

function Key16() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.11px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.89px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">j</p>
      </div>
    </div>
  );
}

function Key17() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.11px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.89px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">k</p>
      </div>
    </div>
  );
}

function Key18() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.11px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.89px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">l</p>
      </div>
    </div>
  );
}

function Row2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row 2">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[6.5px] items-center justify-center px-[20px] py-0 relative w-full">
          <Key10 />
          <Key11 />
          <Key12 />
          <Key13 />
          <Key14 />
          <Key15 />
          <Key16 />
          <Key17 />
          <Key18 />
        </div>
      </div>
    </div>
  );
}

function ShiftKey() {
  return (
    <div className="h-[42px] relative rounded-[8.5px] shrink-0 w-[45px]" data-name="Shift Key">
      <div className="absolute bg-[#454545] css-3kkult inset-0 rounded-[8.5px]" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-0 text-[#a6a6a6] text-[23px] text-center translate-y-[-50%] uppercase" style={{ top: "calc(50% - 1px)" }}>
        <p className="leading-[28px]">􀆝</p>
      </div>
    </div>
  );
}

function Key19() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[-0.36px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-2.36px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">z</p>
      </div>
    </div>
  );
}

function Key20() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[-0.36px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-2.36px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">x</p>
      </div>
    </div>
  );
}

function Key21() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[-0.36px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-2.36px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">c</p>
      </div>
    </div>
  );
}

function Key22() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[-0.36px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-2.36px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">v</p>
      </div>
    </div>
  );
}

function Key23() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[-0.36px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-2.36px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">b</p>
      </div>
    </div>
  );
}

function Key24() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[-0.36px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-2.36px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">n</p>
      </div>
    </div>
  );
}

function Key25() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Key">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[-0.36px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-2.36px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]">m</p>
      </div>
    </div>
  );
}

function Row3() {
  return (
    <div className="basis-0 content-stretch flex gap-[6.5px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Row 3">
      <Key19 />
      <Key20 />
      <Key21 />
      <Key22 />
      <Key23 />
      <Key24 />
      <Key25 />
    </div>
  );
}

function DeleteKey() {
  return (
    <div className="h-[42px] relative rounded-[8.5px] shrink-0 w-[45px]" data-name="Delete Key">
      <div className="absolute bg-[#454545] css-3kkult inset-0 rounded-[8.5px]" data-name="BG" />
      <div className="absolute css-yiriy2 flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-0 text-[#a6a6a6] text-[23px] text-center translate-y-[-50%] uppercase" style={{ top: "calc(50% - 1px)" }}>
        <p className="leading-[28px]">􁂈</p>
      </div>
    </div>
  );
}

function Row5() {
  return (
    <div className="content-stretch flex gap-[14.25px] items-center relative shrink-0 w-full" data-name="Row 3">
      <ShiftKey />
      <Row3 />
      <DeleteKey />
    </div>
  );
}

function KeyboardSwitch() {
  return (
    <div className="h-[42px] relative rounded-[8.5px] shrink-0 w-[92.25px]" data-name="Keyboard Switch">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[0.25px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute css-vig5to flex flex-col font-['SF_Compact_Rounded:Regular',_sans-serif] justify-center leading-[0] left-[-2px] not-italic right-[-1.75px] text-[#a6a6a6] text-[18px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 0.5px)" }}>
        <p className="leading-[21px]">ABC</p>
      </div>
    </div>
  );
}

function Space() {
  return (
    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Space">
      <div className="absolute bg-[#454545] bottom-0 css-3kkult left-0 right-[-0.5px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-17.5px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
        <p className="leading-[30px]"> </p>
      </div>
    </div>
  );
}

function Space1() {
  return (
    <div className="basis-0 content-stretch flex gap-[10px] grow items-center min-h-px min-w-px relative rounded-[8.5px] shrink-0" data-name="Space">
      <Space />
    </div>
  );
}

function Return() {
  return (
    <div className="h-[42px] relative rounded-[8.5px] shrink-0 w-[92.25px]" data-name="Return">
      <div className="absolute bg-[#0091ff] bottom-0 left-0 right-[0.25px] rounded-[8.5px] top-0" data-name="BG" />
      <div className="absolute flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal h-[42px] justify-center leading-[0] left-0 right-[0.25px] text-[19px] text-center text-white translate-y-[-50%]" style={{ top: "calc(50% + 2px)", fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[28px]">􀅇</p>
      </div>
    </div>
  );
}

function Row4() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full" data-name="Row 4">
      <KeyboardSwitch />
      <Space1 />
      <Return />
    </div>
  );
}

function KeyboardLayouts() {
  return (
    <div className="relative shrink-0 w-full" data-name="Keyboard Layouts">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[13px] items-center px-[6.5px] py-0 relative w-full">
          <Row1 />
          <Row2 />
          <Row5 />
          <Row4 />
        </div>
      </div>
    </div>
  );
}

function EmojiAndMic() {
  return (
    <div className="h-[56px] relative shrink-0 w-full" data-name="Emoji and Mic">
      <div className="size-full">
        <div className="box-border content-stretch flex h-[56px] items-start justify-between pb-0 pl-[36px] pr-[39px] pt-[12px] relative w-full">
          <div className="relative shrink-0 size-[26.92px]" data-name="Emoji">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 27">
              <path d={svgPaths.p2d450400} fill="var(--fill-0, white)" fillOpacity="0.73" id="Emoji" />
            </svg>
          </div>
          <div className="h-[28.213px] relative shrink-0 w-[18.866px]" data-name="Mic">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 29">
              <path d={svgPaths.p10f8a600} fill="var(--fill-0, white)" fillOpacity="0.73" id="Mic" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Keyboard() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[2px] pt-[11px] px-0 relative shrink-0 w-full" data-name="Keyboard">
      <Background />
      <AccessoryBar />
      <KeyboardLayouts />
      <EmojiAndMic />
    </div>
  );
}

function Keyboard1() {
  return (
    <div className="absolute bottom-[34px] content-stretch flex flex-col gap-[10px] items-end left-1/2 translate-x-[-50%] w-[385px]" data-name="Keyboard">
      <Keyboard />
    </div>
  );
}

function InfiniteSpiralCircleScreen() {
  return (
    <div className="absolute bg-[#101313] h-[852px] left-[509px] overflow-clip top-[64px] w-[393px]" data-name="Infinite Spiral Circle Screen">
      <StatusBarIPhone />
      <ContentWrapper />
      <Frame117 />
      <Keyboard1 />
    </div>
  );
}

function Time1() {
  return (
    <div className="basis-0 box-border content-stretch flex gap-[10px] grow h-[22px] items-center justify-center min-h-px min-w-px pb-0 pt-[2px] px-0 relative shrink-0" data-name="Time">
      <p className="font-['SF_Pro:Semibold',_sans-serif] font-[590] leading-[22px] relative shrink-0 text-[17px] text-center text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        9:41
      </p>
    </div>
  );
}

function Battery1() {
  return (
    <div className="h-[13px] relative shrink-0 w-[27.328px]" data-name="Battery">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 13">
        <g id="Battery">
          <rect height="12" id="Border" opacity="0.35" rx="3.8" stroke="var(--stroke-0, white)" width="24" x="0.5" y="0.5" />
          <path d={svgPaths.p3bbd9700} fill="var(--fill-0, white)" id="Cap" opacity="0.4" />
          <rect fill="var(--fill-0, white)" height="9" id="Capacity" rx="2.5" width="21" x="2" y="2" />
        </g>
      </svg>
    </div>
  );
}

function Levels1() {
  return (
    <div className="basis-0 box-border content-stretch flex gap-[7px] grow h-[22px] items-center justify-center min-h-px min-w-px pb-0 pt-px px-0 relative shrink-0" data-name="Levels">
      <div className="h-[12.226px] relative shrink-0 w-[19.2px]" data-name="Cellular Connection">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13">
          <path clipRule="evenodd" d={svgPaths.p1e09e400} fill="var(--fill-0, white)" fillRule="evenodd" id="Cellular Connection" />
        </svg>
      </div>
      <div className="h-[12.328px] relative shrink-0 w-[17.142px]" data-name="Wifi">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 13">
          <path clipRule="evenodd" d={svgPaths.p1fac3f80} fill="var(--fill-0, white)" fillRule="evenodd" id="Wifi" />
        </svg>
      </div>
      <Battery1 />
    </div>
  );
}

function StatusBarIPhone1() {
  return (
    <div className="absolute box-border content-stretch flex gap-[154px] items-center justify-center left-0 pb-[19px] pt-[21px] px-[16px] top-0 w-[393px]" data-name="Status bar - iPhone">
      <Time1 />
      <Levels1 />
    </div>
  );
}

function TitleAndBodyTextWrapper1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-full" data-name="title-and-body-text-wrapper">
      <div className="font-['Instrument_Serif:Regular',_sans-serif] leading-[32px] relative shrink-0 text-[#e5e3de] text-[32px] tracking-[0.5px] uppercase w-full">
        <p className="mb-0">A very long AI generated</p>
        <p>{`user note title `}</p>
      </div>
      <p className="font-['IBM_Plex_Sans:Regular',_sans-serif] leading-[24px] opacity-40 relative shrink-0 text-[18px] text-white w-full">This is a detailed note crafted by a user, emphasizing the remarkable and distinctive features of our cutting-edge AI technology. The user has taken the time to highlight how our AI stands out in the industry, showcasing its innovative capabilities and the benefits it brings to various applications.|</p>
    </div>
  );
}

function ContentWrapper1() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[4px] items-start left-0 px-[24px] py-[16px] top-[87px] w-[393px]" data-name="content-wrapper">
      <TitleAndBodyTextWrapper1 />
    </div>
  );
}

function X1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="X">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_37_7830)" id="X">
          <g id="Vector"></g>
          <path d="M18.75 5.25L5.25 18.75" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M18.75 18.75L5.25 5.25" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_37_7830">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#96ee38] box-border content-stretch flex gap-[4px] items-center justify-center p-[8px] relative rounded-[16px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <X1 />
    </div>
  );
}

function Plus1() {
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

function Frame6() {
  return (
    <div className="bg-[rgba(7,8,8,0.45)] box-border content-stretch flex gap-[24px] items-center justify-center p-[8px] relative rounded-[16px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border-[0.5px] border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Plus1 />
    </div>
  );
}

function Frame137() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[20px] shrink-0">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between p-[6px] relative w-full">
          <Frame5 />
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

function Frame120() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full">
      <Frame137 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="overflow-clip size-full">
        <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-[16px] py-[12px] relative w-full">
          <Frame120 />
        </div>
      </div>
    </div>
  );
}

function HouseSimple1() {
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

function IconBase1() {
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

function MagnifyingGlass2() {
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

function MagnifyingGlass3() {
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

function Frame149() {
  return (
    <div className="content-stretch flex gap-[40px] items-center relative shrink-0">
      <HouseSimple1 />
      <IconBase1 />
      <MagnifyingGlass2 />
      <MagnifyingGlass3 />
    </div>
  );
}

function Frame113() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[32px] items-center justify-center px-[16px] py-[12px] relative w-full">
          <Frame149 />
        </div>
      </div>
    </div>
  );
}

function HomeIndicator1() {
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

function Frame215() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame113 />
      <HomeIndicator1 />
    </div>
  );
}

function Frame121() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full">
      <Frame43 />
      <Frame215 />
    </div>
  );
}

function Frame122() {
  return (
    <div className="absolute bg-gradient-to-b bottom-0 content-stretch flex flex-col from-[rgba(7,8,8,0)] gap-[12px] h-[166px] items-center left-0 to-[#96ee38] to-[84.116%] w-[393px]">
      <Frame121 />
    </div>
  );
}

function InfiniteSpiralCircleScreen1() {
  return (
    <div className="absolute bg-[#101313] h-[852px] left-[93px] overflow-clip top-[64px] w-[393px]" data-name="Infinite Spiral Circle Screen">
      <StatusBarIPhone1 />
      <ContentWrapper1 />
      <Frame122 />
    </div>
  );
}

export default function Frame214() {
  return (
    <div className="bg-white relative size-full">
      <InfiniteSpiralCircleScreen />
      <InfiniteSpiralCircleScreen1 />
    </div>
  );
}