import { useEffect, useRef, useState } from "react";
import { Img } from "./ui";
import { heroCarouselImages } from "../data/content";
import { usePrefersReducedMotion } from "../hooks";

/**
 * كاروسيل ديكوري ثلاثي الأبعاد: الكروت موزعة على أسطوانة بنشوفها من جوّا،
 * فالكروت عالأطراف بتطلع أكبر ومايلة. بيلف لحاله وبينسحب بالماوس أو اللمس.
 */
export default function HeroCarousel() {
  const ringRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const velocity = useRef(0);
  const drag = useRef<{ x: number; last: number; t: number } | null>(null);
  const reduced = usePrefersReducedMotion();
  const [dims, setDims] = useState({ radius: 620, cardW: 186, cardH: 250, push: 360 });

  // نكرر الصور لحتى تكون الحلقة مليانة كروت
  const images = [...heroCarouselImages, ...heroCarouselImages.slice(0, 6)];
  const count = images.length;
  const step = 360 / count;

  useEffect(() => {
    const measure = () => {
      const w = wrapRef.current?.offsetWidth ?? 1200;
      if (w < 640) setDims({ radius: 340, cardW: 112, cardH: 150, push: 195 });
      else if (w < 1024) setDims({ radius: 460, cardW: 140, cardH: 188, push: 270 });
      else setDims({ radius: 620, cardW: 186, cardH: 250, push: 360 });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    let raf = 0;
    let prev = performance.now();
    const auto = reduced ? 0 : 0.012; // درجة بالملي ثانية
    const tick = (now: number) => {
      const dt = Math.min(now - prev, 50);
      prev = now;
      if (!drag.current) {
        // بنرجع تدريجياً لسرعة اللف التلقائي بعد السحب
        velocity.current += (auto - velocity.current) * 0.04;
        angle.current += velocity.current * dt;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${dims.push}px) rotateY(${angle.current}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [dims.push, reduced]);

  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, last: e.clientX, t: performance.now() };
    velocity.current = 0;
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const now = performance.now();
    const dx = e.clientX - drag.current.last;
    const delta = dx * 0.12;
    angle.current -= delta;
    velocity.current = -delta / Math.max(now - drag.current.t, 1);
    drag.current.last = e.clientX;
    drag.current.t = now;
  };
  const onUp = () => {
    drag.current = null;
  };

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative mx-auto h-[230px] w-full cursor-grab select-none overflow-hidden active:cursor-grabbing sm:h-[300px] lg:h-[380px]"
      style={{ perspective: "900px", touchAction: "pan-y" }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {/* تلاشي عالأطراف */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-28" />
      <div className="absolute left-1/2 top-1/2" style={{ transformStyle: "preserve-3d" }}>
        <div ref={ringRef} style={{ transformStyle: "preserve-3d" }}>
          {images.map((src, i) => (
            <div
              key={i}
              className="absolute overflow-hidden rounded-2xl border border-white/10 bg-card shadow-card"
              style={{
                width: dims.cardW,
                height: dims.cardH,
                left: -dims.cardW / 2,
                top: -dims.cardH / 2,
                transform: `rotateY(${i * step}deg) translateZ(${-dims.radius}px)`,
                backfaceVisibility: "hidden",
              }}
            >
              <Img src={src} alt="" draggable={false} className="h-full w-full object-cover" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
