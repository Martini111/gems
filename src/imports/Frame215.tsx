import imgAirbnbn from "figma:asset/31a60c48e14ab2409792068b893ad2f89fe32ee0.png";
import imgBooking from "figma:asset/5b3cfe90479339cd9b6b0ce3a3f984507fb58a07.png";
import imgSymbolPng from "figma:asset/af6f06778b34a6b7844168f257fff50611bc7dd9.png";
import imgNotionLogoPng from "figma:asset/23a11437c28415bfa007206f337f8574e5be755d.png";
import imgFigmaElementsIconJpeg from "figma:asset/3085d03acb89ceb3ee706be95dabf37faf78e821.png";
import imgIconJpeg from "figma:asset/18a08bcf7fd7a44c933a9f5f4e3ac5febbbbfaa2.png";

function Airbnbn() {
  return (
    <div className="absolute left-[48px] size-[200px] top-[59px]" data-name="airbnbn">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgAirbnbn} />
    </div>
  );
}

function Booking() {
  return (
    <div className="absolute left-[274px] size-[200px] top-[59px]" data-name="booking">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgBooking} />
    </div>
  );
}

function Fb() {
  return (
    <div className="absolute bg-[#0866ff] left-[48px] size-[200px] top-[294px]" data-name="fb">
      <div className="absolute left-0 size-[200px] top-0" data-name="Symbol.png">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgSymbolPng} />
      </div>
    </div>
  );
}

function Notion() {
  return (
    <div className="absolute bg-white left-[274px] size-[200px] top-[294px]" data-name="notion">
      <div className="absolute left-[18px] size-[164px] top-[18px]" data-name="notion_logo.png">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgNotionLogoPng} />
      </div>
    </div>
  );
}

function Figma() {
  return (
    <div className="absolute bg-[#0866ff] left-[48px] size-[200px] top-[529px]" data-name="figma">
      <div className="absolute left-0 size-[200px] top-0" data-name="figma_elements_icon.jpeg">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgFigmaElementsIconJpeg} />
      </div>
    </div>
  );
}

function Steam() {
  return (
    <div className="absolute bg-[#0866ff] left-[274px] size-[200px] top-[529px]" data-name="steam">
      <div className="absolute left-0 size-[200px] top-0" data-name="Icon.jpeg">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgIconJpeg} />
      </div>
    </div>
  );
}

export default function Frame215() {
  return (
    <div className="bg-white relative size-full">
      <Airbnbn />
      <Booking />
      <Fb />
      <Notion />
      <Figma />
      <Steam />
    </div>
  );
}