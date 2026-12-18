import { useState } from "react";
import { BookingButton } from "../booking/BookingButton";
import { NAV_LINKS } from "../../config/site";
import { Logo } from "./Logo";
import { useActiveSection } from "./useActiveSection";

export function Header() {
  const [open, setOpen] = useState(false);
  const { activeId, activate } = useActiveSection();

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--hairline)] bg-[color:rgb(20_20_20_/_0.92)] backdrop-blur-md">
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4 px-5 md:px-8">
        <Logo compact />

        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Κύρια πλοήγηση">
          {NAV_LINKS.map((link) => {
            const active = (link.sectionIds as readonly string[]).includes(
              activeId ?? "",
            );
            return (
              <a
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={active ? "true" : undefined}
                onClick={() => activate(link.sectionIds[0])}
              >
                {link.label}
                <span className="nav-preview">{link.preview}</span>
              </a>
            );
          })}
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
          <nav className="flex flex-col gap-1" aria-label="Πλοήγηση κινητού">
            {NAV_LINKS.map((link) => {
              const active = (link.sectionIds as readonly string[]).includes(
                activeId ?? "",
              );
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "true" : undefined}
                  className={`border-l-2 py-2.5 pl-3 text-base font-medium transition-colors ${
                    active
                      ? "border-copper text-copper"
                      : "border-transparent text-cream"
                  }`}
                  onClick={() => {
                    activate(link.sectionIds[0]);
                    setOpen(false);
                  }}
                >
                  {link.label}
                </a>
              );
            })}
            <BookingButton className="mt-3 w-full" />
          </nav>
        </div>
      )}
    </header>
  );
}
