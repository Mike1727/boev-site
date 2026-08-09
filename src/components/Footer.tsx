const NAV_LINKS = [
  { href: "#services", label: "Услуги" },
  { href: "#portfolio", label: "Портфолио" },
  { href: "#testimonials", label: "Отзывы" },
  { href: "#contact", label: "Контакты" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="container-x flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-black text-[#0a0a0c]"
            style={{ background: "var(--accent-gradient)" }}
          >
            ГБ
          </span>
          Георгий Боев
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mono-tag text-[12.5px] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="mono-tag text-[12px] text-[var(--text-faint)]">
          © 2026 Георгий Боев
        </p>
      </div>
    </footer>
  );
}
