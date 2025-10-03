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

export default function DaySplitter1() {
  return (
    <div className="relative rounded-[100px] size-full" data-name="day-splitter">
      <DaySplitter />
    </div>
  );
}