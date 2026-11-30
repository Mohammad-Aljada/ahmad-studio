import { processSection, processSteps } from "../data/content";
import { Reveal, SectionHeader, toArabicDigits } from "./ui";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="relative py-20">
      <div className="container-x">
        <SectionHeader id="process-title" badge={processSection.badge} title={processSection.title} highlight={processSection.highlight} />
        <ol className="relative grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          <div aria-hidden="true" className="absolute inset-x-16 top-[3.25rem] hidden h-px bg-gradient-to-l from-primary/0 via-primary/50 to-primary/0 lg:block" />
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="h-full">
              <div className="group relative flex h-full flex-col rounded-3xl border border-line bg-gradient-to-b from-[#1A2040] to-card p-6 transition duration-300 hover:-translate-y-1.5 hover:border-primary/40">
                <span className="relative grid h-11 w-11 place-items-center rounded-full bg-primary text-lg font-bold shadow-glow ring-4 ring-[#1A2040]">
                  {toArabicDigits(i + 1)}
                </span>
                <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                <p className="mt-3 leading-7 text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
