import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials, testimonialsSection } from "../data/content";
import { Reveal, SectionHeader, toArabicDigits } from "./ui";

export default function Testimonials() {
  const n = testimonials.length;
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const next = () => setActive((a) => (a + 1) % n);
  const prev = () => setActive((a) => (a - 1 + n) % n);

  // المسافة الدائرية بين الكرت والكرت النشط (من -n/2 لـ n/2)
  const offsetOf = (i: number) => {
    let d = (i - active + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative overflow-hidden py-20">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.07] blur-[130px]" />
      <div className="container-x relative">
        <SectionHeader id="testimonials-title" badge={testimonialsSection.badge} title={testimonialsSection.title} highlight={testimonialsSection.highlight} />

        <Reveal>
          <div
            className="relative mx-auto h-[300px] sm:h-[290px]"
            aria-roledescription="carousel"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) (dx > 0 ? next : prev)();
              touchX.current = null;
            }}
          >
            {testimonials.map((t, i) => {
              const d = offsetOf(i);
              const isActive = d === 0;
              const visible = Math.abs(d) <= 1;
              return (
                <article
                  key={t.name}
                  aria-hidden={!isActive}
                  onClick={() => !isActive && visible && setActive(i)}
                  className={`absolute left-1/2 top-0 flex h-full w-[86%] flex-col rounded-3xl border p-6 transition-all duration-500 ease-[cubic-bezier(.2,.7,.2,1)] sm:w-[440px] sm:p-7 ${
                    isActive
                      ? "z-10 border-primary/40 bg-gradient-to-b from-primary/[0.12] to-transparent shadow-[0_24px_50px_-34px_rgba(79,70,229,.4)]"
                      : "z-0 cursor-pointer border-line bg-white/[0.03]"
                  }`}
                  style={{
                    // RTL: الكرت التالي على الشمال
                    transform: `translateX(calc(-50% + ${-d * 104}%)) scale(${isActive ? 1 : 0.88})`,
                    opacity: isActive ? 1 : visible ? 0.35 : 0,
                    pointerEvents: visible ? "auto" : "none",
                    filter: isActive ? "none" : "blur(1px)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-sky-brand" aria-label="تقييم ٥ من ٥">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} size={17} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                      ))}
                    </div>
                    <Quote size={34} className="-scale-x-100 text-primary/60" aria-hidden="true" />
                  </div>
                  <p className="mt-5 flex-1 text-lg leading-8 text-white/90">{t.text}</p>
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
            })}
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="الرأي السابق"
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-white transition hover:border-white/30 hover:bg-white/5"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`الرأي ${toArabicDigits(i + 1)}`}
                  aria-current={i === active ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-primary" : "w-2 bg-white/25 hover:bg-white/45"}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="الرأي التالي"
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-white transition hover:border-white/30 hover:bg-white/5"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
