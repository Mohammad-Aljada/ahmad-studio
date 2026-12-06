import { useEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode, type ElementType } from "react";
import { Scribble } from "./icons";
import type { tools } from "../data/content";

export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  from = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  /** اتجاه الدخول عند السكرول: من تحت، أو من اليمين، أو من الشمال */
  from?: "up" | "right" | "left";
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${from !== "up" ? `reveal-${from}` : ""} ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur sm:text-sm">
      {children}
    </span>
  );
}

/** كلمة أو عنوان تحته الخط السماوي المرسوم باليد، قريب من الحروف */
// gap: بُعد الخط عن الحروف. الخط ما بياخذ مكان بالسطر، فتباعد الأسطر ما بيتغيّر
export function Underline({ children, gap = "top-[112%]" }: { children: ReactNode; gap?: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <Scribble className={`pointer-events-none absolute left-0 h-[0.2em] w-full ${gap}`} />
    </span>
  );
}

/** العنوان مع خط تحت كلمة وحدة منه بس (highlight) */
export function HighlightedTitle({ text, highlight, gap = "top-[112%]" }: { text: string; highlight: string; gap?: string }) {
  const i = text.indexOf(highlight);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <Underline gap={gap}>{highlight}</Underline>
      {text.slice(i + highlight.length)}
    </>
  );
}

export function SectionHeader({ badge, title, highlight, id }: { badge: string; title: string; highlight: string; id?: string }) {
  return (
    <Reveal className="mb-10 flex flex-col items-center gap-4 text-center sm:mb-14">
      <Badge>{badge}</Badge>
      <h2 id={id} className="text-3xl font-bold leading-[1.45] sm:text-4xl md:text-[2.75rem]">
        <HighlightedTitle text={title} highlight={highlight} />
      </h2>
    </Reveal>
  );
}

/** تحويل الأرقام للأرقام العربية المشرقية */
export const toArabicDigits = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

/** رقم بيزيد من 0 لقيمته لما يبين عالشاشة. بيحافظ على الرموز زي "+" و "%" */
export function CountUp({ value, duration = 1800 }: { value: string; duration?: number }) {
  const m = value.match(/^(\D*)(\d+)(\D*)$/);
  const target = m ? parseInt(m[2], 10) : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || !m) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          setN(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);
  if (!m) return <>{value}</>;
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">
        {m[1]}
        {n}
        {m[3]}
      </span>
    </span>
  );
}

/** أيقونة أداة بشكل أيقونات أدوبي: مربع غامق وحروف ملونة */
export function ToolTile({ tool, className = "" }: { tool: (typeof tools)[number]; className?: string }) {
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

/** للعناصر الطافية (كلاس float): الميلان r بالدرجات، وfd تأخير الطفو عشان ما يتحركوا سوا */
export const fl = (r: number, fd: number) => ({ "--r": `${r}deg`, "--fd": `${fd}s` }) as CSSProperties;

/** صورة بتبين مكانها لمعة (skeleton) لحد ما تحمّل، مفيدة لما النت ضعيف */
export function Img({ className = "", onLoad, onError, ...props }: ComponentProps<"img">) {
  const ref = useRef<HTMLImageElement>(null);
  const [done, setDone] = useState(false);
  // إذا الصورة محمّلة من قبل (من الكاش) ما في داعي للّمعة
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setDone(true);
  }, []);
  return (
    <img
      ref={ref}
      {...props}
      onLoad={(e) => {
        setDone(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setDone(true);
        onError?.(e);
      }}
      className={`${className} ${done ? "" : "skel"}`}
    />
  );
}
