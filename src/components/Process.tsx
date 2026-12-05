import { processSection, processSteps } from "../data/content";
import { Reveal, SectionHeader, toArabicDigits } from "./ui";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="relative py-20">
      <div className="container-x">
        <SectionHeader id="process-title" badge={processSection.badge} title={processSection.title} highlight={processSection.highlight} />
        <ol className="relative grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="h-full">
              <div className="group relative flex h-full flex-col rounded-3xl border border-line bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-primary/40">
                <span className="relative grid h-11 w-11 place-items-center rounded-full bg-primary text-lg font-bold">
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
