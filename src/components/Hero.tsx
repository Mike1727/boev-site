import Reveal from "./Reveal";
import { ArrowIcon } from "./icons";
import { stack } from "@/lib/content";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[150px] pb-24 md:pt-[180px] md:pb-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          <Reveal className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/60 px-4 py-2">
            <span
              className="h-2 w-2 rounded-full bg-[#4ade80]"
              style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
            />
            <span className="mono-tag text-[12.5px] text-[var(--text-muted)]">
              Открыт для новых проектов
            </span>
          </Reveal>

          <Reveal as="h1" delay={80} className="text-[2.6rem] font-extrabold leading-[1.06] sm:text-[3.4rem] lg:text-[3.85rem]">
            Делаю сайты и приложения,
            <br />
            которые <span className="accent-italic">приносят заявки</span>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-[46ch] text-[1.05rem] leading-relaxed text-[var(--text-muted)]">
              Георгий Боев — full-stack разработчик. Сайты, Telegram-боты, мобильные
              приложения и дизайн: беру проект от идеи до запуска сам, без цепочки
              подрядчиков, и поддерживаю после релиза.
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn btn-primary">
              Обсудить проект
              <ArrowIcon className="h-4 w-4" />
            </a>
            <a href="#portfolio" className="btn btn-ghost">
              Смотреть портфолио
            </a>
          </Reveal>

          <Reveal delay={320} className="mt-14">
            <p className="mono-tag mb-4 text-[11.5px] uppercase tracking-[0.14em] text-[var(--text-faint)]">
              Стек и инструменты
            </p>
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex w-max animate-marquee gap-3">
                {[...stack, ...stack].map((item, i) => (
                  <span
                    key={`${item}-${i}`}
                    className="mono-tag whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[12.5px] text-[var(--text-muted)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-[380px]">
          <div
            className="relative aspect-[4/5] w-full rounded-[28px] border border-[var(--border-strong)] p-1"
            style={{
              background:
                "linear-gradient(160deg, rgba(255,90,31,0.5), rgba(255,45,85,0.15) 45%, rgba(10,10,12,0.4) 80%)",
            }}
          >
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[24px] bg-[#0d0d0f]">
              <div
                className="absolute -bottom-10 h-[70%] w-[85%] rounded-full opacity-70 blur-3xl"
                style={{ background: "var(--accent-gradient)" }}
              />
              <span
                className="relative font-serif text-[7rem] italic text-[#f4f3f1] opacity-95"
                style={{ animation: "float-slow 7s ease-in-out infinite" }}
              >
                ГБ
              </span>
              <p className="relative mt-2 mono-tag text-[12px] text-[var(--text-muted)]">
                фото скоро здесь
              </p>
            </div>
          </div>

          <div
            className="absolute -left-6 bottom-10 rounded-2xl border border-[var(--border-strong)] bg-[#131316]/90 px-4 py-3 shadow-2xl backdrop-blur"
            style={{ animation: "float-slow 6s ease-in-out infinite" }}
          >
            <p className="text-[15px] font-bold">Full-stack</p>
            <p className="mono-tag text-[11.5px] text-[var(--text-muted)]">frontend + backend</p>
          </div>

          <div
            className="absolute -right-5 top-9 rounded-2xl border border-[var(--border-strong)] bg-[#131316]/90 px-4 py-3 shadow-2xl backdrop-blur"
            style={{ animation: "float-slow 8s ease-in-out infinite 1s" }}
          >
            <p className="text-[15px] font-bold">1 человек</p>
            <p className="mono-tag text-[11.5px] text-[var(--text-muted)]">весь проект</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
