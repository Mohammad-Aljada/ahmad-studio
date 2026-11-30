import { cta, messages, waLink } from "../data/content";
import { HighlightedTitle, Reveal } from "./ui";
import { WhatsAppIcon } from "./icons";

export default function CTA() {
  return (
    <section aria-labelledby="cta-title" className="py-20">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#5B53F0] via-primary to-[#3730A3] px-6 py-14 text-center shadow-[0_40px_100px_-40px_rgba(79,70,229,.9)] sm:px-12 sm:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-sky-brand/30 blur-3xl" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.9) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
            />
            <h2 id="cta-title" className="relative text-3xl font-black leading-[1.45] sm:text-4xl md:text-5xl">
              <HighlightedTitle text={cta.title} highlight={cta.highlight} />
            </h2>
            <p className="relative mx-auto mt-5 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">{cta.text}</p>
            <a
              href={waLink(messages.start)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn relative mt-8 bg-white px-8 py-3.5 text-primary shadow-xl hover:-translate-y-0.5 hover:bg-white/95"
            >
              <WhatsAppIcon size={20} />
              {cta.button}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
