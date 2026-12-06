import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, UserRound, X } from "lucide-react";
import type { Work } from "../data/content";
import { Img, toArabicDigits } from "./ui";

export default function WorkModal({ work, onClose }: { work: Work; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const total = work.images.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // RTL: السهم اليسار = التالي
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button, a[href]");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      previouslyFocused?.focus();
    };
  }, [onClose, next, prev]);

  const columns = [
    { title: "المشكلة", text: work.problem },
    { title: "الحل", text: work.solution },
    { title: "النتيجة", text: work.result },
  ];

  return (
    <div
      className="animate-fade fixed inset-0 z-50 flex items-end justify-center bg-[#05070F]/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="work-modal-title"
        className="animate-modal relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl border border-line bg-card p-5 shadow-2xl sm:rounded-3xl sm:p-10"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="work-modal-title" className="text-2xl font-bold sm:text-4xl">
              {work.title}
            </h3>
            <span className="mt-3 inline-block rounded-full border border-sky-brand/30 bg-sky-brand/10 px-4 py-1.5 text-sm font-medium text-sky-200">
              {work.category}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-white/80 transition hover:rotate-90 hover:border-white/30 hover:bg-white/5 hover:text-white sm:h-12 sm:w-12"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* سلايدر الصور */}
        <div
          className="relative mt-6 overflow-hidden rounded-2xl bg-bg sm:mt-8"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) (dx > 0 ? next : prev)();
            touchX.current = null;
          }}
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
            style={{ transform: `translateX(${index * 100}%)` }}
          >
            {work.images.map((im, i) => (
              <Img
                key={im.src}
                src={im.src}
                alt={im.alt}
                aria-hidden={i !== index}
                className="aspect-[16/10] w-full shrink-0 object-cover"
                draggable={false}
              />
            ))}
          </div>
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="الصورة السابقة"
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-black/65 sm:right-4 sm:h-12 sm:w-12"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="الصورة التالية"
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-black/65 sm:left-4 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
            </>
          )}
          <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-sm font-medium text-white backdrop-blur sm:bottom-4 sm:left-4" aria-live="polite" aria-label={`الصورة ${toArabicDigits(index + 1)} من ${toArabicDigits(total)}`}>
            {/* الرقم الحالي عاليمين متل التصميم */}
            <span aria-hidden="true">{toArabicDigits(total)}/{toArabicDigits(index + 1)}</span>
          </span>
        </div>

        {total > 1 && (
          <div className="mt-4 flex justify-center gap-2" role="tablist" aria-label="صور المشروع">
            {work.images.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`الصورة ${toArabicDigits(i + 1)}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-7 bg-sky-brand" : "w-2 bg-white/25 hover:bg-white/45"}`}
              />
            ))}
          </div>
        )}

        <p className="mt-8 flex items-center gap-2 text-muted">
          <UserRound size={18} aria-hidden="true" />
          صاحب البراند: <span className="font-bold text-white">{work.owner}</span>
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-8">
          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="text-lg font-bold text-sky-brand">{c.title}</h4>
              <p className="mt-2 leading-8 text-white/85">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
