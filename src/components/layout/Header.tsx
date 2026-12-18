import { useState } from "react";
import { BookingButton } from "../booking/BookingButton";
import { NAV_LINKS } from "../../config/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--hairline)] bg-[color:rgb(20_20_20_/_0.92)] backdrop-blur-md">
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4 px-5 md:px-8">
        <Logo compact />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Κύρια πλοήγηση">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <BookingButton className="min-h-11 px-4 text-sm" />
        </div>

        <button
          type="button"
          className="btn-ghost min-h-11 px-3 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Κλείσιμο" : "Μενού"}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-[color:var(--hairline)] bg-charcoal-deep px-5 py-5 lg:hidden"
        >
          <nav className="flex flex-col gap-4" aria-label="Πλοήγηση κινητού">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-medium text-cream"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <BookingButton className="mt-2 w-full" />
          </nav>
        </div>
      )}
    </header>
  );
}
