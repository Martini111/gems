function Frame191() {
  return <div className="bg-white h-[12px] shrink-0 w-px" />;
}

function Frame184() {
  return <div className="bg-[rgba(255,255,255,0.2)] h-[5px] shrink-0 w-px" />;
}

export default function ScrollbarLineInstance() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative size-full" data-name="scrollbar-line-instance">
      <Frame191 />
      {[...Array(7).keys()].map((_, i) => (
        <Frame184 key={i} />
      ))}
    </div>
  );
}