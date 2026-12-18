import { BookingButton } from "../booking/BookingButton";
import { HOURS, NAV_LINKS, SITE_DOMAIN, SITE_NAME } from "../../config/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--hairline)] bg-charcoal-deep">
      <div className="wrap grid gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
            Boutique studio λειτουργικής προπόνησης. 8–10 μέλη ανά ώρα.
          </p>
          <a
            href="https://gridzero.gr"
            className="mt-4 inline-block text-sm font-semibold text-copper"
          >
            {SITE_DOMAIN}
          </a>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-cream uppercase">
            Ωράριο
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {HOURS.map((entry) => (
              <li key={entry.days}>
                <span className="block text-cream">{entry.days}</span>
                {entry.slots.join(" · ")}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-cream uppercase">
            Πλοήγηση
          </p>
          <nav className="mt-4 flex flex-col gap-3" aria-label="Υποσέλιδο">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted hover:text-cream"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <BookingButton className="mt-6" />
        </div>
      </div>
      <div className="border-t border-[color:var(--hairline)]">
        <div className="wrap flex flex-col gap-2 px-5 py-5 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © 2026 {SITE_NAME}
          </p>
          <p>gridzero.gr</p>
        </div>
      </div>
    </footer>
  );
}
