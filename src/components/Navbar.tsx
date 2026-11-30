import { Home, Layers, LayoutGrid, MessageSquareQuote } from "lucide-react";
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
      <img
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

  const mobileItems: { id: SectionId; label: string; Icon: typeof Home }[] = [
    { id: "home", label: "الرئيسية", Icon: Home },
    { id: "services", label: "الخدمات", Icon: Layers },
    { id: "works", label: "الأعمال", Icon: LayoutGrid },
    { id: "testimonials", label: "الآراء", Icon: MessageSquareQuote },
  ];

  const MobileItem = ({ id, label, Icon }: (typeof mobileItems)[number]) => {
    const on = active === id;
    return (
      <a
        href={`#${id}`}
        onClick={go(id)}
        aria-current={on ? "true" : undefined}
        className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-full py-2 text-[11px] font-medium transition-colors duration-300 ${
          on ? "bg-primary text-white shadow-glow" : "text-muted hover:text-white"
        }`}
      >
        <Icon size={19} strokeWidth={2} aria-hidden="true" />
        <span className="truncate">{label}</span>
      </a>
    );
  };

  return (
    <>
      {/* ديسكتوب */}
      <header className="fixed inset-x-0 top-4 z-40 hidden md:block">
        <nav
          aria-label="التنقل الرئيسي"
          className="container-x flex items-center justify-between gap-4 rounded-full border border-line bg-[#0F1428]/75 py-2.5 pe-2.5 ps-3 shadow-card backdrop-blur-xl"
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

      {/* موبايل: الشعار فوق */}
      <header className="absolute inset-x-0 top-0 z-40 md:hidden">
        <div className="container-x flex items-center justify-center py-4">
          <Brand />
        </div>
      </header>

      {/* موبايل: ناف بار عائم تحت */}
      <nav
        aria-label="التنقل السريع"
        className="fixed inset-x-3 bottom-3 z-40 md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="relative mx-auto flex max-w-md items-center gap-1 rounded-full border border-line bg-[#11162B]/90 p-1.5 shadow-card backdrop-blur-xl">
          <MobileItem {...mobileItems[0]} />
          <MobileItem {...mobileItems[1]} />
          <div className="flex w-[76px] shrink-0 justify-center">
            <a
              href={waLink(messages.start)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={hero.primaryCta}
              className="-mt-9 flex flex-col items-center gap-1"
            >
              <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-white shadow-glow ring-4 ring-bg transition-transform duration-300 active:scale-95">
                <WhatsAppIcon size={24} />
              </span>
              <span className="whitespace-nowrap text-[10.5px] font-bold text-white">{hero.primaryCta}</span>
            </a>
          </div>
          <MobileItem {...mobileItems[2]} />
          <MobileItem {...mobileItems[3]} />
        </div>
      </nav>
    </>
  );
}
