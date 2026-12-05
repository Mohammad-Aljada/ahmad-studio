import { useEffect, useRef, useState, type ReactNode, type ElementType } from "react";
import { Scribble } from "./icons";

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

export function Badge({ children, tone = "primary" }: { children: ReactNode; tone?: "primary" | "sky" }) {
  const dot = tone === "sky" ? "bg-sky-brand" : "bg-primary";
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur sm:text-sm">
      <span className={`h-1.5 w-1.5 rounded-full ${dot} shadow-[0_0_10px_2px] shadow-primary/60`} />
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
