import { hero, messages, waLink } from "../data/content";
import { scrollToSection } from "../hooks";
import { Badge } from "./ui";
import { Scribble, WhatsAppIcon } from "./icons";
import HeroCarousel from "./HeroCarousel";
import { ArrowLeft } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 short:pt-24">
      {/* توهجات */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute right-[-10%] top-40 h-72 w-72 rounded-full bg-sky-brand/10 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at 50% 20%, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 20%, black 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-x relative flex flex-col items-center text-center">
        <div className="animate-fade">
          <Badge>{hero.badge}</Badge>
        </div>
        <h1 id="hero-title" className="mt-5 text-[2.3rem] font-black leading-[1.55] sm:text-5xl/[1.55] md:text-6xl/[1.55] lg:text-[4.25rem]/[1.55] short:mt-4 short:text-5xl/[1.45]">
          <span className="block">{hero.titleLine1}</span>
          <span className="relative inline-block pb-[0.5em]">
            {hero.titleLine2}
            <Scribble className="absolute bottom-0 left-0 h-[0.2em] w-full" />
          </span>
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8 short:mt-3 short:text-base short:leading-7">{hero.description}</p>
        <div className="mt-6 flex w-full items-center justify-center gap-3 sm:mt-8 sm:w-auto short:mt-6">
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

      <div className="relative mt-4 sm:mt-6 lg:mt-4 short:-mt-2">
        <HeroCarousel />
      </div>
    </section>
  );
}
