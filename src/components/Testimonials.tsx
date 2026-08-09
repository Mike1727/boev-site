import Reveal from "./Reveal";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="container-x">
        <Reveal className="mono-tag mb-4 text-[12.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
          Отзывы
        </Reveal>
        <Reveal as="h2" delay={60} className="mb-14 max-w-[20ch] text-[2.1rem] font-extrabold leading-[1.12] sm:text-[2.5rem]">
          Что говорят <span className="accent-italic">клиенты</span>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 100}
              className="card-surface flex h-full flex-col justify-between p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
            >
              <p className="text-[1.02rem] leading-relaxed text-[var(--text)]">
                «{t.quote}»
              </p>
              <div className="mt-7 flex items-center gap-3">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[13px] font-bold text-[#0a0a0c]"
                  style={{ background: "var(--accent-gradient)" }}
                >
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-[0.92rem] font-semibold">{t.name}</p>
                  <p className="mono-tag text-[11.5px] text-[var(--text-muted)]">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
