import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { workFilters, works, worksSection, type Work } from "../data/content";
import { Img, Reveal, SectionHeader } from "./ui";
import WorkModal from "./WorkModal";

const PER_PAGE = 4;

export default function Works() {
  const [filter, setFilter] = useState<(typeof workFilters)[number]>("الكل");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<Work | null>(null);

  const filtered = useMemo(() => (filter === "الكل" ? works : works.filter((w) => w.category === filter)), [filter]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const goTo = (p: number) => {
    setPage(p);
    document.getElementById("works")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Bento: صف (عريض + ضيق) وبعده صف (ضيق + عريض)
  const spanFor = (i: number) => {
    const row = Math.floor(i / 2);
    const alone = i === visible.length - 1 && i % 2 === 0;
    if (alone) return "md:col-span-12";
    const wide = (i % 2 === 0) === (row % 2 === 0);
    return wide ? "md:col-span-7" : "md:col-span-5";
  };

  return (
    <section id="works" aria-labelledby="works-title" className="relative py-20">
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-primary/15 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeader id="works-title" badge={worksSection.badge} title={worksSection.title} highlight={worksSection.highlight} />

        <Reveal className="mb-8 flex justify-center">
          <div role="tablist" aria-label="فلترة الأعمال" className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-white/[0.03] p-1.5">
            {workFilters.map((f) => {
              const on = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setFilter(f);
                    setPage(1);
                  }}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 sm:px-5 ${
                    on ? "bg-primary text-white shadow-glow" : "text-muted hover:text-white"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div key={`${filter}-${page}`} className="grid gap-4 sm:gap-5 md:grid-cols-12">
          {visible.map((w, i) => (
            <Reveal key={w.id} delay={i * 80} className={spanFor(i)}>
              <button
                type="button"
                onClick={() => setOpen(w)}
                aria-label={`افتح تفاصيل مشروع ${w.title}`}
                className="group relative block h-72 w-full overflow-hidden rounded-3xl border border-line bg-card text-start sm:h-80 lg:h-[22rem]"
              >
                <Img
                  src={w.images[0].src}
                  alt={w.images[0].alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070A14] via-[#070A14]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                  <div>
                    <h3 className="text-xl font-bold sm:text-2xl">{w.title}</h3>
                    <p className="mt-1 text-sm text-white/75">{w.short}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {w.category}
                  </span>
                </div>
                <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-transparent transition duration-300 group-hover:ring-primary/60" />
              </button>
            </Reveal>
          ))}
        </div>

        {pages > 1 && (
          <nav aria-label="صفحات الأعمال" className="mt-10 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => goTo(page - 1)}
              disabled={page === 1}
              aria-label="الصفحة السابقة"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-white transition hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => goTo(p)}
                aria-current={p === page ? "page" : undefined}
                aria-label={`الصفحة ${p}`}
                className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold transition ${
                  p === page ? "bg-primary text-white shadow-glow" : "border border-line text-muted hover:text-white"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goTo(page + 1)}
              disabled={page === pages}
              aria-label="الصفحة التالية"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-white transition hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>

      {open && <WorkModal work={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
