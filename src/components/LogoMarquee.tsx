import { brandLogos } from "../data/content";

function Track({ direction, tone }: { direction: "left" | "right"; tone: "primary" | "dark" }) {
  // نسختين متطابقتين من القائمة (وكل نسخة مكررة) لحتى يكون اللف بدون فراغ
  const half = [...brandLogos, ...brandLogos];
  const items = [...half, ...half];
  return (
    <div
      dir="ltr"
      className={`flex overflow-hidden border-y py-3.5 sm:py-4 ${
        tone === "primary"
          ? "border-white/10 bg-primary"
          : "border-white/10 bg-[#232A5C]"
      }`}
    >
      <div className={`flex w-max shrink-0 items-center ${direction === "left" ? "marquee-left" : "marquee-right"}`}>
        {items.map((b, i) => (
          <span key={i} className="mx-6 flex items-center gap-2.5 whitespace-nowrap text-base font-bold text-white sm:mx-9 sm:text-lg" dir="rtl">
            <img src={b.icon} alt="" className="h-6 w-6 sm:h-7 sm:w-7" />
            {b.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function LogoMarquee() {
  return (
    <div aria-hidden="true" className="relative -mt-4 h-40 overflow-hidden sm:h-48">
      <div className="absolute -left-[10%] -right-[10%] top-1/2 -translate-y-1/2 -rotate-[8deg] sm:-rotate-[4deg]">
        <Track direction="right" tone="dark" />
      </div>
      <div className="absolute -left-[10%] -right-[10%] top-1/2 -translate-y-1/2 rotate-[6deg] sm:rotate-[3deg]">
        <Track direction="left" tone="primary" />
      </div>
    </div>
  );
}
