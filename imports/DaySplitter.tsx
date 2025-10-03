function DaySplitter() {
  return (
    <div className="relative rounded-[100px] size-full" data-name="day-splitter">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[5px] items-center justify-center overflow-clip px-[17px] py-[21px] relative size-full text-center text-nowrap text-white">
          <div className="flex flex-col font-['EB_Garamond:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[32px]">
            <p className="leading-[24px] text-nowrap whitespace-pre">20</p>
          </div>
          <p className="font-['IBM_Plex_Sans:Regular',_sans-serif] leading-[20px] not-italic opacity-40 relative shrink-0 text-[14px] whitespace-pre">Sep, 25</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

export default function DaySplitter1() {
  return (
    <div className="bg-[#0e1010] relative rounded-[100px] size-full" data-name="day-splitter">
      <DaySplitter />
    </div>
  );
}