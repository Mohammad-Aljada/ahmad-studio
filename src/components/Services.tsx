import { Check, Clock, PenTool, RefreshCw, LayoutGrid } from "lucide-react";
import { services, servicesSection, waLink, type ServiceIcon } from "../data/content";
import { Reveal, SectionHeader } from "./ui";
import { WhatsAppIcon } from "./icons";

const icons: Record<ServiceIcon, typeof PenTool> = { logo: PenTool, refresh: RefreshCw, full: LayoutGrid };

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-20">
      <div className="container-x">
        <SectionHeader id="services-title" badge={servicesSection.badge} title={servicesSection.title} highlight={servicesSection.highlight} />
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            const f = s.featured;
            return (
              <Reveal key={s.title} delay={i * 100} className="h-full">
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition duration-300 hover:-translate-y-1.5 sm:p-7 ${
                    f
                      ? "border-sky-brand/60 bg-gradient-to-b from-sky-brand/[0.12] to-transparent shadow-[0_20px_50px_-32px_rgba(27,163,224,.35)]"
                      : "border-line bg-white/[0.03] hover:border-primary/40 hover:shadow-[0_24px_60px_-30px_rgba(79,70,229,.7)]"
                  }`}
                >
                  {f && <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-sky-brand" />}
                  <div className="flex items-center justify-between">
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-2xl ${
                        f ? "bg-sky-brand text-white" : "bg-primary/15 text-primary-hover"
                      }`}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className={`text-sm font-bold ${f ? "text-sky-brand" : "text-muted"}`} dir="ltr">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                  <p className={`mt-2 leading-7 ${f ? "text-sky-100/90" : "text-muted"}`}>{s.description}</p>

                  <div className="my-6 h-px bg-white/[0.08]" />

                  <p className="text-sm font-bold">تشمل الباقة</p>
                  <ul className="mt-4 flex-1 space-y-3">
                    {s.includes.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[0.95rem] leading-7 text-white/85">
                        <span
                          className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                            f ? "bg-sky-brand/20 text-sky-brand" : "bg-primary/20 text-primary-hover"
                          }`}
                        >
                          <Check size={13} strokeWidth={3} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 h-px bg-white/[0.08]" />

                  <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                    <Clock size={16} aria-hidden="true" />
                    مدة التنفيذ: <span className="font-bold text-white">{s.duration}</span>
                  </p>

                  <a
                    href={waLink(s.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-5 w-full ${
                      f
                        ? "btn-primary !bg-sky-brand !shadow-none hover:!bg-[#2db2ee]"
                        : "btn-primary !shadow-none"
                    }`}
                  >
                    <WhatsAppIcon size={18} />
                    {s.cta}
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
