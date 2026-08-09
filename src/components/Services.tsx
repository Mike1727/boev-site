import Reveal from "./Reveal";
import { services } from "@/lib/content";
import { GlobeIcon, BotIcon, DeviceIcon, PenIcon } from "./icons";

const ICONS = {
  globe: GlobeIcon,
  bot: BotIcon,
  device: DeviceIcon,
  pen: PenIcon,
};

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Reveal className="mono-tag mb-4 text-[12.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
              Что я делаю
            </Reveal>
            <Reveal as="h2" delay={60} className="text-[2.1rem] font-extrabold leading-[1.12] sm:text-[2.5rem]">
              Полный цикл разработки — от идеи до <span className="accent-italic">запуска</span>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-6 max-w-[46ch] text-[1.02rem] leading-relaxed text-[var(--text-muted)]">
                Работаю один, поэтому в проекте нет лишних передач между людьми — от
                макета до продакшена всё решаю сам. Делаю сайты и приложения так, чтобы
                клиент получил не «красивую картинку», а рабочий инструмент: быстрый,
                понятный на телефоне и с чётким путём к заявке.
              </p>
            </Reveal>
            <Reveal delay={220} className="mt-8 flex flex-wrap gap-3">
              {["Без лишних абстракций", "Понятные сроки", "Поддержка после запуска"].map((tag) => (
                <span
                  key={tag}
                  className="mono-tag rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[12px] text-[var(--text-muted)]"
                >
                  {tag}
                </span>
              ))}
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {services.map((service, i) => {
              const Icon = ICONS[service.icon];
              return (
                <Reveal
                  key={service.title}
                  delay={i * 90}
                  className="card-surface group relative overflow-hidden p-6 transition-all duration-300 hover:border-[var(--border-strong)] hover:-translate-y-1"
                >
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                    style={{ background: "var(--accent-gradient)" }}
                  />
                  <div
                    className="relative mb-5 grid h-12 w-12 place-items-center rounded-xl border border-[var(--border)] text-[var(--accent)]"
                    style={{ background: "var(--accent-soft)" }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="relative text-[1.15rem] font-bold">{service.title}</h3>
                  <p className="relative mt-2.5 text-[0.94rem] leading-relaxed text-[var(--text-muted)]">
                    {service.description}
                  </p>
                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="mono-tag rounded-md bg-[var(--surface-2)] px-2 py-1 text-[11px] text-[var(--text-faint)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
