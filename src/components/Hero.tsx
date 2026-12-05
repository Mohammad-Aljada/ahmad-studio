import { about, hero, messages, site, waLink } from "../data/content";
import { scrollToSection } from "../hooks";
import { Badge, HighlightedTitle } from "./ui";
import { WhatsAppIcon } from "./icons";
import HeroCarousel from "./HeroCarousel";
import { ArrowLeft } from "lucide-react";

// تأخير ظهور كل جزء بالهيرو (بالمللي ثانية)
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** أيقونة أداة بشكل أيقونات أدوبي: مربع غامق وحروف ملونة */
function ToolTile({ tool, className = "" }: { tool: (typeof hero.tools)[number]; className?: string }) {
  return (
    <span
      title={tool.name}
      dir="ltr"
      className={`grid place-items-center rounded-[22%] border-2 font-bold leading-none tracking-tight shadow-card ${className}`}
      style={{ background: tool.bg, color: tool.fg, borderColor: tool.fg, fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}
    >
      {tool.short}
    </span>
  );
}

/** يطفو حوالين العنوان: الميلان r بالدرجات، وfd تأخير الطفو عشان ما يتحركوا سوا */
const fl = (r: number, fd: number) => ({ "--r": `${r}deg`, "--fd": `${fd}s` }) as React.CSSProperties;

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 sm:pt-24 md:pt-28 short:pt-24">
      {/* توهجات */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute right-[-10%] top-40 h-72 w-72 rounded-full bg-sky-brand/10 blur-[100px]" />
      </div>

      <div className="container-x relative flex flex-col items-center text-center">
        <div className="hero-in" style={d(100)}>
          <Badge>{hero.badge}</Badge>
        </div>
        <div className="relative">
        {/* الصورة الشخصية وأدوات أدوبي، بتطفي على جنبين العنوان */}
        <div aria-hidden="true" className="pointer-events-none">
          <div className="hero-in absolute -top-[4.5rem] right-0 md:-right-20 md:top-4 lg:-right-44" style={d(700)}>
            <div className="float" style={fl(-8, 0)}>
              <img
                src={site.avatar}
                alt=""
                width={800}
                height={1000}
                className="h-[3.75rem] w-12 rounded-2xl border-2 border-white/15 bg-primary object-cover object-top shadow-card md:h-20 md:w-[4.25rem] lg:h-32 lg:w-28 lg:rounded-3xl"
              />
            </div>
          </div>
          <div className="hero-in absolute -top-[4.5rem] left-0 md:-left-20 md:top-0 lg:-left-36" style={d(850)}>
            <div className="float" style={fl(10, 1.2)}>
              <ToolTile tool={hero.tools[0]} className="h-11 w-11 text-lg md:h-14 md:w-14 md:text-2xl lg:h-[4.5rem] lg:w-[4.5rem] lg:text-3xl" />
            </div>
          </div>
          <div className="hero-in absolute -top-10 left-[3.25rem] md:-left-12 md:top-auto md:bottom-0 lg:-left-20" style={d(1000)}>
            <div className="float" style={fl(-12, 2.4)}>
              <ToolTile tool={hero.tools[1]} className="h-9 w-9 text-sm md:h-12 md:w-12 md:text-xl lg:h-16 lg:w-16 lg:text-[1.7rem]" />
            </div>
          </div>
        </div>
        <h1 id="hero-title" className="mt-5 text-[2.3rem] font-black leading-[1.55] sm:text-5xl/[1.55] md:text-6xl/[1.55] lg:text-[4.25rem]/[1.55] short:mt-4 short:text-5xl/[1.45]">
          <span className="hero-in block" style={d(250)}>{hero.titleLine1}</span>
          <span className="hero-in block" style={d(400)}>
            <HighlightedTitle text={hero.titleLine2} highlight={hero.titleHighlight} gap="top-[92%]" />
          </span>
        </h1>
        <p className="sr-only">{`${about.imageAlt}. بشتغل على ${hero.tools.map((t) => t.name).join(" و ")}`}</p>
        </div>
        <p style={d(600)} className="hero-in mt-4 max-w-xl text-[15px] leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8 short:mt-3 short:text-base short:leading-7">{hero.description}</p>
        <div style={d(750)} className="hero-in mt-6 flex w-full items-center justify-center gap-3 sm:mt-8 sm:w-auto short:mt-6">
          <a href={waLink(messages.start)} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 !px-4 sm:flex-none sm:!px-6 sm:min-w-[180px]">
            <WhatsAppIcon size={19} />
            {hero.primaryCta}
          </a>
          <a
            href="#works"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("works");
            }}
            className="btn-outline flex-1 !px-4 sm:flex-none sm:!px-6 sm:min-w-[180px]"
          >
            {hero.secondaryCta}
            <ArrowLeft size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div style={d(950)} className="hero-in hero-in-plain relative mt-4 sm:mt-6 lg:mt-4 short:-mt-2">
        <HeroCarousel />
      </div>
    </section>
  );
}
