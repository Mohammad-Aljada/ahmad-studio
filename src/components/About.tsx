import { about, site, stats } from "../data/content";
import { Badge, CountUp, HighlightedTitle, Reveal } from "./ui";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-20">
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-10 h-80 w-80 rounded-full bg-primary/15 blur-[120px]" />
      <div className="container-x relative">
        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <Reveal from="right" className="order-2 text-center md:order-1 md:text-start">
            <Badge>{about.badge}</Badge>
            <h2 id="about-title" className="mt-5 text-3xl font-bold leading-[1.45] sm:text-4xl md:text-[2.75rem]">
              <HighlightedTitle text={about.title} highlight={about.highlight} />
            </h2>
            <p className="mt-5 text-base leading-8 text-muted sm:text-lg">{about.text}</p>
          </Reveal>

          <Reveal from="left" delay={120} className="order-1 mx-auto w-full max-w-sm md:order-2">
            <div className="group relative">
              <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/40 to-sky-brand/20 opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-primary">
                <img
                  src={site.avatar}
                  alt={about.imageAlt}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 80}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-primary to-[#3B33C4] px-4 py-6 text-center transition-transform duration-300 hover:-translate-y-1 sm:py-7">
                <div aria-hidden="true" className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-white/10 blur-xl" />
                <p className="relative text-3xl font-black tabular-nums sm:text-4xl" dir="ltr"><CountUp value={s.value} /></p>
                <p className="relative mt-1.5 text-sm text-white/80">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
