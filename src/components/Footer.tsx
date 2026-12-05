import { footer, site } from "../data/content";
import { scrollToSection } from "../hooks";
import { BehanceIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "./icons";

const socialIcons = {
  whatsapp: WhatsAppIcon,
  behance: BehanceIcon,
  instagram: InstagramIcon,
  x: XIcon,
  linkedin: LinkedInIcon,
};

export default function Footer() {
  return (
    <footer className="border-t border-line bg-[#080B15] pb-28 pt-20 md:pb-20">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="text-2xl font-bold">{site.name}</p>
            <p className="mt-4 max-w-sm leading-8 text-muted">{footer.description}</p>
          </div>
          <nav aria-label="روابط سريعة">
            <p className="font-bold">روابط سريعة</p>
            <ul className="mt-4 space-y-3">
              {footer.quickLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(l.id);
                    }}
                    className="text-muted transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-bold">حساباتي</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {footer.socials.map((s) => {
                const Icon = socialIcons[s.type];
                return (
                  <li key={s.type}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white/[0.03] text-white/80 transition duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white"
                    >
                      <Icon size={18} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-line pt-6 text-center text-sm text-muted">{footer.copyright}</div>
      </div>
    </footer>
  );
}
