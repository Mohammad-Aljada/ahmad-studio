import { useEffect, useRef, useState, type ReactNode, type ElementType } from "react";
import { Scribble } from "./icons";

export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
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
// gap: المسافة بين الحروف والخط. عناوين فيها ياء نازلة (عملائي، عليها) بدها مسافة أكبر
export function Underline({ children, gap = "pb-[0.3em]" }: { children: ReactNode; gap?: string }) {
  return (
    <span className={`relative inline-block ${gap}`}>
      {children}
      <Scribble className="absolute bottom-0 left-0 h-[0.2em] w-full" />
    </span>
  );
}

export function SectionHeader({ badge, title, id }: { badge: string; title: string; id?: string }) {
  return (
    <Reveal className="mb-10 flex flex-col items-center gap-4 text-center sm:mb-14">
      <Badge>{badge}</Badge>
      <h2 id={id} className="text-3xl font-bold leading-tight sm:text-4xl md:text-[2.75rem]">
        <Underline gap="pb-[0.45em]">{title}</Underline>
      </h2>
    </Reveal>
  );
}

/** تحويل الأرقام للأرقام العربية المشرقية */
export const toArabicDigits = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
