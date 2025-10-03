import imgIconJpeg from "figma:asset/b2b370e188918a3ffae0d9fb949095064a1a2d9a.png";
import imgIconJpeg1 from "figma:asset/25693fc439038caa955e91934030c4f29402343c.png";
import imgImage1 from "figma:asset/524df768b40c28ab558a628d5a240b8a1261c631.png";
import imgImage2 from "figma:asset/6334371d0abcb5c8970c6354f212721eece4cd69.png";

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

function Frame4() {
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
      <Frame4 />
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

function Frame5() {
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
      <Frame5 />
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

export default function TitleAndBodyTextWrapper() {
  return (
    <div className="bg-[#0e1010] relative rounded-[32px] size-full" data-name="title-and-body-text-wrapper">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[18px] relative size-full">
          <Frame216 />
          <Frame72 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#96ee38] border-solid inset-0 pointer-events-none rounded-[32px]" />
    </div>
  );
}