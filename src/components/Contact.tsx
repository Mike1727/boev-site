"use client";

import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import { TelegramIcon, MailIcon, PhoneIcon, CheckIcon } from "./icons";

const CONTACT_EMAIL = "bgd.2202@gmail.com";
const CONTACT_TELEGRAM = "mb2202mb";
const CONTACT_PHONE_RAW = "79629274900";
const CONTACT_PHONE_DISPLAY = "+7 962 927-49-00";

const CONTACT_CARDS = [
  {
    icon: TelegramIcon,
    label: "Telegram",
    value: `@${CONTACT_TELEGRAM}`,
    href: `https://t.me/${CONTACT_TELEGRAM}`,
    hint: "Обычно отвечаю быстрее всего",
  },
  {
    icon: MailIcon,
    label: "Почта",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    hint: "Для подробного описания задачи",
  },
  {
    icon: PhoneIcon,
    label: "Телефон",
    value: CONTACT_PHONE_DISPLAY,
    href: `tel:+${CONTACT_PHONE_RAW}`,
    hint: "Звонок или сообщение",
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const contact = String(form.get("contact") ?? "");
    const message = String(form.get("message") ?? "");

    const subject = `Заявка с сайта от ${name || "клиента"}`;
    const body = `Имя: ${name}\nКак связаться: ${contact}\n\nСообщение:\n${message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  }

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container-x">
        <div className="card-surface relative overflow-hidden p-8 sm:p-12 lg:p-16">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{ background: "var(--accent-gradient)" }}
          />
          <div className="relative grid gap-14 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Reveal className="mono-tag mb-4 text-[12.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Контакты
              </Reveal>
              <Reveal as="h2" delay={60} className="text-[2.1rem] font-extrabold leading-[1.12] sm:text-[2.5rem]">
                Обсудим <span className="accent-italic">ваш проект</span>?
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-5 max-w-[42ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)]">
                  Расскажите, что нужно сделать — отвечу с вопросами и примерными
                  сроками. Можно написать напрямую или заполнить форму.
                </p>
              </Reveal>

              <div className="mt-9 flex flex-col gap-3">
                {CONTACT_CARDS.map((card, i) => (
                  <Reveal key={card.label} delay={200 + i * 80}>
                    <a
                      href={card.href}
                      target={card.href.startsWith("http") ? "_blank" : undefined}
                      rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                    >
                      <span
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[var(--accent)]"
                        style={{ background: "var(--accent-soft)" }}
                      >
                        <card.icon className="h-5 w-5" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[0.95rem] font-semibold">{card.value}</span>
                        <span className="mono-tag block text-[11.5px] text-[var(--text-faint)]">
                          {card.hint}
                        </span>
                      </span>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={120}>
              {sent ? (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
                  <span
                    className="mb-5 grid h-14 w-14 place-items-center rounded-full text-[#0a0a0c]"
                    style={{ background: "var(--accent-gradient)" }}
                  >
                    <CheckIcon className="h-6 w-6" />
                  </span>
                  <h3 className="text-[1.2rem] font-bold">Письмо почти готово</h3>
                  <p className="mt-2 max-w-[32ch] text-[0.92rem] text-[var(--text-muted)]">
                    Открылся почтовый клиент с заполненным письмом — останется его
                    отправить. Или напишите в Telegram для более быстрого ответа.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mono-tag mt-6 text-[12.5px] text-[var(--accent)] underline-offset-4 hover:underline"
                  >
                    Заполнить ещё раз
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label htmlFor="name" className="mono-tag mb-2 block text-[12px] text-[var(--text-muted)]">
                      Имя
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Как к вам обращаться"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3.5 text-[0.95rem] outline-none transition-colors placeholder:text-[var(--text-faint)] focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact" className="mono-tag mb-2 block text-[12px] text-[var(--text-muted)]">
                      Telegram, почта или телефон
                    </label>
                    <input
                      id="contact"
                      name="contact"
                      type="text"
                      required
                      placeholder="@username, email или номер"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3.5 text-[0.95rem] outline-none transition-colors placeholder:text-[var(--text-faint)] focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mono-tag mb-2 block text-[12px] text-[var(--text-muted)]">
                      О проекте
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Что нужно сделать, есть ли сроки и бюджет"
                      className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3.5 text-[0.95rem] outline-none transition-colors placeholder:text-[var(--text-faint)] focus:border-[var(--accent)]"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary mt-1 justify-center">
                    Отправить заявку
                  </button>
                  <p className="mono-tag text-center text-[11.5px] text-[var(--text-faint)]">
                    Откроется письмо на {CONTACT_EMAIL}
                  </p>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
