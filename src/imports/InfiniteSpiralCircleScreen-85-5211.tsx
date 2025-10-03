import svgPaths from "./svg-yk7glsbcge";
import imgIconJpeg from "figma:asset/b2b370e188918a3ffae0d9fb949095064a1a2d9a.png";
import imgIconJpeg1 from "figma:asset/25693fc439038caa955e91934030c4f29402343c.png";
import imgImage1 from "figma:asset/524df768b40c28ab558a628d5a240b8a1261c631.png";
import imgImage2 from "figma:asset/6334371d0abcb5c8970c6354f212721eece4cd69.png";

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

function Frame216() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[5px] items-start leading-[24px] not-italic relative text-[16px] w-full">
        <p className="font-['IBM_Plex_Sans:Medium',_sans-serif] relative shrink-0 text-[#778888] w-full">AI Summary</p>
        <p className="bg-clip-text font-['IBM_Plex_Sans:Regular',_sans-serif] relative shrink-0 w-full" style={{ WebkitTextFillColor: "transparent" }}>
          A concise overview of artificial intelligence, highlighting its capabilities, applications, and impact on various industries.
        </p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="mr-[-4px] relative rounded-[100px] shrink-0 size-[16px] z-[2]">
      <div className="overflow-clip relative size-[16px]">
        <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="Icon.jpeg">
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgIconJpeg} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#010101] border-solid inset-[-2px] pointer-events-none rounded-[102px]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="mr-[-4px] overflow-clip relative rounded-[100px] shrink-0 size-[16px] z-[1]">
      <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="Icon.jpeg">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgIconJpeg1} />
      </div>
    </div>
  );
}

function Frame81() {
  return (
    <div className="box-border content-stretch flex isolate items-center pl-0 pr-[4px] py-0 relative shrink-0">
      <Frame3 />
      <Frame2 />
    </div>
  );
}

function Frame80() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#778888] text-[11px] text-nowrap tracking-[2px] uppercase">
        <p className="leading-[20px] whitespace-pre">Helpful materials</p>
      </div>
      <Frame81 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="overflow-clip relative rounded-[100px] shrink-0 size-[16px]">
      <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="Icon.jpeg">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgIconJpeg} />
      </div>
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
      <Frame5 />
      <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] opacity-70 relative shrink-0 text-[#778888] text-[13px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">YouTube</p>
      </div>
    </div>
  );
}

function Frame76() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] min-w-full relative shrink-0 text-[#d6dbdb] text-[14px]" style={{ width: "min-content" }}>
        Lenovo legion pro 7 upgrade
      </p>
      <Frame75 />
    </div>
  );
}

function Frame77() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-[180px]">
      <div className="h-[101px] pointer-events-none relative rounded-[12px] shrink-0 w-full" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain rounded-[12px] size-full" src={imgImage1} />
        <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 rounded-[12px]" />
      </div>
      <Frame76 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="overflow-clip relative rounded-[100px] shrink-0 size-[16px]">
      <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="vimeo_icon.jpeg">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgIconJpeg1} />
      </div>
    </div>
  );
}

function Frame82() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
      <Frame6 />
      <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] opacity-70 relative shrink-0 text-[#778888] text-[13px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Vimeo</p>
      </div>
    </div>
  );
}

function Frame83() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] min-w-full relative shrink-0 text-[#d6dbdb] text-[14px]" style={{ width: "min-content" }}>
        Lenovo 1 year service
      </p>
      <Frame82 />
    </div>
  );
}

function Frame78() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-[180px]">
      <div className="h-[101px] pointer-events-none relative rounded-[12px] shrink-0 w-full" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[12px] size-full" src={imgImage2} />
        <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 rounded-[12px]" />
      </div>
      <Frame83 />
    </div>
  );
}

function Frame79() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
      <Frame77 />
      <Frame78 />
    </div>
  );
}

function Frame72() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] items-start relative w-full">
        <Frame80 />
        <Frame79 />
      </div>
    </div>
  );
}

function TitleAndBodyTextWrapper1() {
  return (
    <div className="bg-[#0e1010] relative rounded-[32px] shrink-0 w-full" data-name="title-and-body-text-wrapper">
      <div className="overflow-clip size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start p-[18px] relative w-full">
          <Frame216 />
          <Frame72 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#96ee38] border-solid inset-0 pointer-events-none rounded-[32px]" />
    </div>
  );
}

function ContentWrapper() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[32px] items-start left-0 px-[24px] py-[16px] top-[87px] w-[393px]" data-name="content-wrapper">
      <TitleAndBodyTextWrapper />
      <TitleAndBodyTextWrapper1 />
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

function Frame7() {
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
          <Frame7 />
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
    <div className="absolute bg-gradient-to-b bottom-0 content-stretch flex flex-col from-[rgba(7,8,8,0)] gap-[12px] h-[110px] items-center left-0 to-[#96ee38] to-[84.116%] w-[393px]">
      <Frame118 />
    </div>
  );
}

export default function InfiniteSpiralCircleScreen() {
  return (
    <div className="bg-[#101313] relative size-full" data-name="Infinite Spiral Circle Screen">
      <StatusBarIPhone />
      <ContentWrapper />
      <Frame117 />
    </div>
  );
}