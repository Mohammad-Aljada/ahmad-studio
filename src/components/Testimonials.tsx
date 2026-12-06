import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { testimonials, testimonialsSection } from "../data/content";
import { Badge, HighlightedTitle, Reveal } from "./ui";
import { usePrefersReducedMotion } from "../hooks";

const SPEED = 22; // بكسل بالثانية: سرعة الحركة التلقائية (بطيئة وناعمة)
const EASE = 2.2; // قديش بسرعة بترجع السرعة لطبيعتها بعد السحب أو الوقوف
const n = testimonials.length;
// الكروت معكوسة جوّا الشريط، عشان القراءة من اليمين للشمال تمشي ١، ٢، ٣…
const ordered = testimonials.map((t, i) => ({ t, i })).reverse();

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
 * شريط آراء بيتحرك لحاله ببطء، وبتقدر تسحبه بالماوس أو بإصبعك، أو تنقّل بالأسهم.
 * الشريط فيه نسختين من الكروت، ولما يخلص نص بيرجع لأوله بدون ما يبين.
 */
export default function Testimonials() {
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const nudgeRef = useRef<(dir: 1 | -1) => void>(() => {});
  const reduced = usePrefersReducedMotion();
  const [range, setRange] = useState(`1–${Math.min(3, n)}`);

  useEffect(() => {
    const view = viewRef.current;
    const track = trackRef.current;
    if (!view || !track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-i]"));
    let pos = 0; // كم بكسل متحرك الشريط (من 0 لعرض نسخة وحدة)
    let vel = reduced ? 0 : SPEED; // السرعة الحالية، بتقرّب بنعومة من السرعة المطلوبة
    let nudge = 0; // مسافة باقية من ضغطة سهم
    let pausedUntil = 0; // بعد ضغطة سهم بنوقف الحركة التلقائية شوي
    let dragging = false;
    let hover = false;
    let lastX = 0;
    let lastT = 0;
    let raf = 0;
    let prev = performance.now();
    let shown = "";
    const half = () => track.scrollWidth / 2;
    const step = () => (cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 320);

    // الكروت الظاهرة كاملة: أول وحدة من اليمين هي رقم البداية
    const updateRange = (offset: number) => {
      const vw = view.clientWidth;
      const seen: number[] = [];
      for (let k = cards.length - 1; k >= 0; k--) {
        const c = cards[k];
        const left = c.offsetLeft + offset;
        if (left >= -4 && left + c.offsetWidth <= vw + 4) seen.push(Number(c.dataset.i));
      }
      if (!seen.length) return;
      const first = seen[0] + 1;
      const last = Math.min(first + seen.length - 1, n);
      const text = first === last ? `${first}` : `${first}–${last}`;
      if (text !== shown) {
        shown = text;
        setRange(text);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (!dragging) {
        if (Math.abs(nudge) > 0.5) {
          const move = nudge * (1 - Math.exp(-dt * 5)); // حركة ناعمة للكرت التالي
          pos += move;
          nudge -= move;
          vel = 0;
        } else {
          nudge = 0;
          const target = reduced || hover || now < pausedUntil ? 0 : SPEED;
          vel += (target - vel) * (1 - Math.exp(-dt * EASE));
          pos += vel * dt;
        }
      }
      const w = half();
      pos = ((pos % w) + w) % w;
      const offset = pos - w;
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      updateRange(offset);
      raf = requestAnimationFrame(tick);
    };

    // السهم: التالي (←) بيجيب الكرت اللي على الشمال، السابق (→) بيرجع
    nudgeRef.current = (dir) => {
      nudge += dir * step();
      pausedUntil = performance.now() + 4000;
    };

    const down = (e: PointerEvent) => {
      dragging = true;
      nudge = 0;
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
    // البداية: أول رأي على اليمين، فالعدّاد بيبلش من ١
    const firstCard = cards.filter((c) => c.dataset.i === "0")[1] ?? cards[0];
    const vw = view.clientWidth;
    const fit = Math.max(1, Math.floor((vw + step() - firstCard.offsetWidth) / step())); // كم كرت بيوسع
    const pad = (vw - (fit - 1) * step() - firstCard.offsetWidth) / 2; // الكروت بالنص
    pos = vw - pad - firstCard.offsetWidth - firstCard.offsetLeft + half();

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

  const arrowBtn =
    "grid h-12 w-12 place-items-center rounded-full border border-line text-white transition hover:border-white/30 hover:bg-white/5 active:scale-95";

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative overflow-hidden py-20">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.07] blur-[130px]" />

      {/* العنوان على اليمين، والأسهم والعدّاد على الشمال */}
      <Reveal className="container-x relative mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-start">
          <Badge>{testimonialsSection.badge}</Badge>
          <h2 id="testimonials-title" className="text-3xl font-bold leading-[1.45] sm:text-4xl md:text-[2.75rem]">
            <HighlightedTitle text={testimonialsSection.title} highlight={testimonialsSection.highlight} />
          </h2>
        </div>
        <div dir="ltr" className="flex items-center gap-4 self-center sm:self-auto">
          <button type="button" onClick={() => nudgeRef.current(1)} aria-label="الرأي التالي" className={arrowBtn}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <span className="min-w-[4.5rem] text-center text-base tabular-nums text-muted" aria-live="polite">
            {range} / {n}
          </span>
          <button type="button" onClick={() => nudgeRef.current(-1)} aria-label="الرأي السابق" className={arrowBtn}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </Reveal>

      <Reveal>
        {/* عرض الشاشة كامل، والأطراف بتختفي بالتدريج */}
        <div
          ref={viewRef}
          dir="ltr"
          aria-roledescription="carousel"
          aria-label="آراء العملاء"
          className="relative overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <div ref={trackRef} className="flex w-max cursor-grab items-stretch will-change-transform" style={{ touchAction: "pan-y" }}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-stretch gap-4 pe-4 sm:gap-5 sm:pe-5" aria-hidden={copy === 1 || undefined}>
                {ordered.map(({ t, i }) => (
                  <div key={t.name} data-i={i} className="flex">
                    <Card t={t} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
