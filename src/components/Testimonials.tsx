import { useEffect, useRef } from "react";
import { Quote, Star } from "lucide-react";
import { testimonials, testimonialsSection } from "../data/content";
import { Reveal, SectionHeader } from "./ui";
import { usePrefersReducedMotion } from "../hooks";

const SPEED = 40; // بكسل بالثانية: سرعة الحركة التلقائية

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <article dir="rtl" className="flex w-[300px] shrink-0 select-none flex-col rounded-3xl border border-line bg-white/[0.03] p-6 sm:w-[400px] sm:p-7">
      <div className="flex items-center justify-between">
        <div className="flex gap-1 text-sky-brand" aria-label="تقييم ٥ من ٥">
          {Array.from({ length: 5 }).map((_, s) => (
            <Star key={s} size={17} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          ))}
        </div>
        <Quote size={34} className="-scale-x-100 text-primary/60" aria-hidden="true" />
      </div>
      <p className="mt-5 flex-1 text-base leading-8 text-white/90 sm:text-lg">{t.text}</p>
      <div className="mt-5 flex items-center gap-3 border-t border-white/[0.08] pt-5">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-lg font-bold" aria-hidden="true">
          {t.name.replace("د. ", "").charAt(0)}
        </span>
        <div>
          <p className="font-bold">{t.name}</p>
          <p className="text-sm text-muted">{t.project}</p>
        </div>
      </div>
    </article>
  );
}

/**
 * شريط آراء بيتحرك لحاله، وبتقدر تسحبه بالماوس أو بإصبعك.
 * الشريط فيه نسختين من الكروت، ولما يخلص نص بيرجع لأوله بدون ما يبين.
 */
export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let pos = 0; // كم بكسل متحرك الشريط (من 0 لعرض نسخة وحدة)
    let vel = 0; // سرعة السحب بعد ما تفلته
    let dragging = false;
    let hover = false;
    let lastX = 0;
    let lastT = 0;
    let raf = 0;
    let prev = performance.now();
    const half = () => track.scrollWidth / 2;

    const apply = () => {
      const w = half();
      pos = ((pos % w) + w) % w;
      track.style.transform = `translate3d(${pos - w}px, 0, 0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (!dragging) {
        if (Math.abs(vel) > 5) {
          pos += vel * dt;
          vel *= Math.pow(0.04, dt); // بيبطّأ بعد ما تفلته
        } else if (!reduced && !hover) {
          pos += SPEED * dt; // باتجاه اليمين
        }
      }
      apply();
      raf = requestAnimationFrame(tick);
    };

    const down = (e: PointerEvent) => {
      dragging = true;
      vel = 0;
      lastX = e.clientX;
      lastT = performance.now();
      track.setPointerCapture(e.pointerId);
      track.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      pos += dx;
      vel = (dx / Math.max(now - lastT, 1)) * 1000;
      lastX = e.clientX;
      lastT = now;
    };
    const up = () => {
      dragging = false;
      track.style.cursor = "";
    };
    const enter = (e: PointerEvent) => e.pointerType === "mouse" && (hover = true);
    const leave = () => (hover = false);

    track.addEventListener("pointerdown", down);
    track.addEventListener("pointermove", move);
    track.addEventListener("pointerup", up);
    track.addEventListener("pointercancel", up);
    track.addEventListener("pointerenter", enter);
    track.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("pointerdown", down);
      track.removeEventListener("pointermove", move);
      track.removeEventListener("pointerup", up);
      track.removeEventListener("pointercancel", up);
      track.removeEventListener("pointerenter", enter);
      track.removeEventListener("pointerleave", leave);
    };
  }, [reduced]);

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative overflow-hidden py-20">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.07] blur-[130px]" />
      <div className="container-x relative">
        <SectionHeader id="testimonials-title" badge={testimonialsSection.badge} title={testimonialsSection.title} highlight={testimonialsSection.highlight} />
      </div>

      <Reveal>
        {/* عرض الشاشة كامل، والأطراف بتختفي بالتدريج */}
        <div
          dir="ltr"
          aria-roledescription="carousel"
          aria-label="آراء العملاء"
          className="relative overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div ref={trackRef} className="flex w-max cursor-grab items-stretch will-change-transform" style={{ touchAction: "pan-y" }}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-stretch gap-4 pe-4 sm:gap-5 sm:pe-5" aria-hidden={copy === 1 || undefined}>
                {testimonials.map((t) => (
                  <Card key={t.name} t={t} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
