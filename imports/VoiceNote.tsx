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

function Link() {
  return (
    <div className="absolute bg-[#ff925a] right-[-8.54px] rounded-[100px] size-[40px] top-[-8px]" data-name="link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[5px] items-center justify-center overflow-clip px-[16px] py-[20px] relative size-[40px]">
        <Waveform />
      </div>
    </div>
  );
}

export default function VoiceNote() {
  return (
    <div className="bg-[#0e1010] relative rounded-[32px] size-full" data-name="voice-note">
      <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-center p-[9px] relative size-full">
          <p className="-webkit-box bg-clip-text bg-gradient-to-b css-gptlvh font-['IBM_Plex_Sans:Medium',_sans-serif] from-[#e5e3de] leading-[16px] min-w-full not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[13px] text-center to-[rgba(229,227,222,0)]" style={{ WebkitTextFillColor: "transparent", width: "min-content" }}>{`Hey team, just a quick heads up! We've got a meeting lined up for the 25th of September. Make sure to mark your calendars!`}</p>
          <p className="-webkit-box css-vk9lwr font-['IBM_Plex_Sans:Regular',_sans-serif] leading-[20px] min-w-full not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#778888] text-[14px] text-center" style={{ width: "min-content" }}>
            2:32
          </p>
          <Link />
        </div>
      </div>
    </div>
  );
}