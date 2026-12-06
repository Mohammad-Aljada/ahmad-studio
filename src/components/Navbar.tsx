import { useEffect, useRef, useState } from "react";
import { Img } from "./ui";
import { Menu, X } from "lucide-react";
import { navLinks, site, waLink, messages, hero, type SectionId } from "../data/content";
import { scrollToSection, useActiveSection } from "../hooks";
import { WhatsAppIcon } from "./icons";

const allIds = navLinks.map((l) => l.id);

function Brand() {
  return (
    <a
      href="#home"
      onClick={(e) => {
        e.preventDefault();
        scrollToSection("home");
      }}
      className="flex shrink-0 items-center gap-2.5"
    >
      <Img
        src={site.avatar}
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-primary/60"
      />
      <span className="text-base font-bold">{site.name}</span>
    </a>
  );
}

export default function Navbar() {
  const active = useActiveSection(allIds);

  const go = (id: SectionId) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  // موبايل: قائمة الهامبرغر
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);
  const goMobile = (id: SectionId) => (e: React.MouseEvent) => {
    setOpen(false);
    go(id)(e);
  };

  return (
    <>
      {/* ديسكتوب */}
      <header className="container-x fixed inset-x-0 top-4 z-40 hidden md:block">
        <nav
          aria-label="التنقل الرئيسي"
          className="flex items-center justify-between gap-4 rounded-full border border-line bg-[#0F1428]/75 py-2.5 pe-2.5 ps-3 shadow-card backdrop-blur-xl"
        >
          <Brand />
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => {
              const on = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    aria-current={on ? "true" : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 lg:px-4 ${
                      on ? "bg-primary/15 text-white" : "text-muted hover:text-white"
                    }`}
                  >
                    {l.label}
                    {on && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-primary" />}
                  </a>
                </li>
              );
            })}
          </ul>
          <a href={waLink(messages.start)} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5 !text-sm">
            <WhatsAppIcon size={18} />
            {hero.primaryCta}
          </a>
        </nav>
      </header>

      {/* موبايل: هيدر ثابت فيه الشعار وزر الهامبرغر */}
      <header className="container-x fixed inset-x-0 top-3 z-40 md:hidden">
        <div ref={menuRef} className="relative">
          <div className="flex items-center justify-between rounded-full border border-line bg-[#0F1428]/80 py-1.5 pe-1.5 ps-2 shadow-card backdrop-blur-xl">
            <Brand />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "سكّر القائمة" : "افتح القائمة"}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-white transition hover:border-white/30 hover:bg-white/5"
            >
              {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>

          <nav
            id="mobile-menu"
            aria-label="التنقل الرئيسي"
            className={`absolute inset-x-0 top-full mt-2 origin-top rounded-3xl border border-line bg-[#0F1428]/95 p-2 shadow-card backdrop-blur-xl transition duration-300 ease-out ${
              open ? "visible scale-100 opacity-100" : "invisible -translate-y-2 scale-[0.98] opacity-0"
            }`}
          >
            <ul className="flex flex-col">
              {navLinks.map((l) => {
                const on = active === l.id;
                return (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      onClick={goMobile(l.id)}
                      aria-current={on ? "true" : undefined}
                      tabIndex={open ? 0 : -1}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-colors ${
                        on ? "bg-primary/15 text-white" : "text-muted hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {l.label}
                      {on && <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={waLink(messages.start)}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              <WhatsAppIcon size={19} />
              {hero.primaryCta}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
