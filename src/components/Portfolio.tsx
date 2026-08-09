import Reveal from "./Reveal";
import { portfolio } from "@/lib/content";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal className="mono-tag mb-4 text-[12.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
              Портфолио
            </Reveal>
            <Reveal as="h2" delay={60} className="text-[2.1rem] font-extrabold leading-[1.12] sm:text-[2.5rem]">
              Несколько примеров <span className="accent-italic">проектов</span>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="max-w-[38ch] text-[0.95rem] leading-relaxed text-[var(--text-muted)]">
              Демо-кейсы для примера оформления — реальное портфолио скоро заменит их.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {portfolio.map((project, i) => (
            <Reveal
              key={project.name}
              delay={i * 90}
              className="card-surface group overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--border-strong)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--border)] bg-[#0d0d0f]">
                <div
                  className={`absolute inset-0 bg-gradient-to-br opacity-25 transition-opacity duration-500 group-hover:opacity-40 ${project.accent}`}
                />
                <div className="absolute inset-x-4 top-4 flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <div className="absolute inset-x-6 top-11 flex flex-col gap-2">
                  <div className="h-2.5 w-2/5 rounded-full bg-white/15" />
                  <div className="h-2 w-4/5 rounded-full bg-white/10" />
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="h-12 rounded-lg bg-white/10" />
                    <div className="h-12 rounded-lg bg-white/10" />
                    <div className="h-12 rounded-lg bg-white/10" />
                  </div>
                </div>
                <span className="mono-tag absolute bottom-4 right-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] text-white/70 backdrop-blur">
                  демо-кейс
                </span>
              </div>

              <div className="p-6">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h3 className="text-[1.1rem] font-bold">{project.name}</h3>
                  <span className="mono-tag whitespace-nowrap rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-[11px] text-[var(--text-muted)]">
                    {project.type}
                  </span>
                </div>
                <p className="text-[0.94rem] leading-relaxed text-[var(--text-muted)]">
                  {project.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
