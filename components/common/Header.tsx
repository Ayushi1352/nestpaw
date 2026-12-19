"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { CompanyData, HeaderData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { buttonArrow, buttonClass, container } from "@/components/ui/classes";

type Props = {
  data?: HeaderData;
  company: CompanyData;
};

const isCurrent = (url: string, pathname: string) =>
  url === "/" ? pathname === "/" : pathname === url || pathname.startsWith(`${url}/`);

const navLinkClass = (active: boolean) =>
  `relative inline-flex items-center gap-[0.35rem] whitespace-nowrap px-[0.95rem] py-[0.5rem] font-sans text-[1.24rem] font-medium transition-colors after:absolute after:bottom-[0.1rem] after:left-1/2 after:size-[0.32rem] after:-translate-x-1/2 after:rounded-full after:bg-[var(--color-accent)] after:transition-opacity ${
    active
      ? "text-[var(--color-ink)] after:opacity-100"
      : "text-[var(--color-text-soft)] after:opacity-0 hover:text-[var(--color-ink)]"
  }`;

export const Header = ({ data, company }: Props) => {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [specialtyPath, setSpecialtyPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const menuOpen = menuPath === pathname;
  const specialtyOpen = specialtyPath === pathname;
  const setMenuOpen = (open: boolean) => {
    setMenuPath(open ? pathname : null);
    if (open) setMobileServicesPath(null);
  };
  const setSpecialtyOpen = (open: boolean) => setSpecialtyPath(open ? pathname : null);
  const [mobileServicesPath, setMobileServicesPath] = useState<string | null>(null);
  const mobileServicesOpen = menuOpen && mobileServicesPath === pathname;
  const setMobileServicesOpen = (open: boolean) => setMobileServicesPath(open ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  if (!data) return null;

  return (
    <>
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,box-shadow] duration-300 ${
        scrolled ? "bg-[var(--color-glass)] shadow-[0_1px_0_var(--color-border)] backdrop-blur-md" : "bg-[var(--color-bg-main)]"
      }`}
    >
      <div className={`${container} flex h-16 items-center justify-between gap-3 sm:h-[4.4rem] sm:gap-4 lg:h-[6rem] lg:gap-[2rem]`}>
        <Link href={data.logoUrl} aria-label={data.homeLabel} className="shrink-0">
          <Logo company={company} />
        </Link>

        <nav aria-label={data.mainNavLabel} className="hidden items-center lg:flex">
          {data.navLinks.map((link) => {
            const active = isCurrent(link.url, pathname);

            if (link.url === "/services") {
              return (
                <div
                  key={link.id}
                  className="relative"
                  onMouseEnter={() => setSpecialtyOpen(true)}
                  onMouseLeave={() => setSpecialtyOpen(false)}
                >
                  <Link href={link.url} aria-current={active ? "page" : undefined} className={navLinkClass(active)}>
                    {link.label}
                    <Icon
                      name="LuChevronDown"
                      className={`size-[1rem] transition-transform duration-300 ${specialtyOpen ? "rotate-180" : ""}`}
                    />
                  </Link>

                  {specialtyOpen && (
                    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-[0.9rem]">
                      <div className="grid w-[40rem] grid-cols-2 gap-x-[1.2rem] rounded-[1.6rem] bg-[var(--color-bg-card)] p-[1.2rem] shadow-[0_30px_60px_-20px_var(--color-shadow)] ring-1 ring-[var(--color-border)]">
                        {data.specialtyLinks.map((item, idx) => (
                          <Link
                            key={item.id}
                            href={item.url}
                            className={`group/item flex items-center gap-[0.9rem] rounded-[1rem] px-[0.9rem] py-[0.75rem] font-sans text-[1.18rem] transition-colors ${
                              isCurrent(item.url, pathname)
                                ? "bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)]"
                                : "text-[var(--color-text)] hover:bg-[var(--color-bg-tint)]"
                            }`}
                          >
                            <span className="font-display text-[0.95rem] text-[var(--color-accent)]">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="flex-1 font-medium">{item.label}</span>
                            <Icon
                              name="LuArrowUpRight"
                              className="size-[1rem] opacity-0 transition-opacity group-hover/item:opacity-100"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link key={link.id} href={link.url} aria-current={active ? "page" : undefined} className={navLinkClass(active)}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 lg:gap-[1rem]">
          <Link
            href={data.buttonUrl}
            className={`${buttonClass} hidden h-11 gap-2 rounded-full pl-5 pr-1.5 text-[0.95rem] md:inline-flex lg:h-[3.9rem] lg:gap-[0.9rem] lg:pl-[1.9rem] lg:pr-[0.45rem] lg:text-[1.2rem]`}
          >
            {data.buttonText}
            <span className="grid size-8 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-ink)] lg:size-[2.8rem]">
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.1rem]`} />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={data.openMenuLabel}
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center rounded-full bg-[var(--color-bg-tint)] sm:size-11 text-[var(--color-ink)] transition-colors hover:bg-[var(--color-brand-soft)] lg:hidden"
          >
            <Icon name="LuMenu" className="size-5" />
          </button>
        </div>
      </div>

    </header>

      {/* Mobile / Tablet Drawer: kept outside <header>, whose backdrop blur would otherwise trap these fixed panels inside it */}
      <div
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-50 bg-[var(--color-overlay)] backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <nav
        aria-label={data.mobileNavLabel}
        className={`fixed inset-y-0 right-0 z-50 flex w-full flex-col sm:max-w-[24rem] bg-[var(--color-ink)] text-[var(--color-chalk)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-ink-line)] px-4 sm:h-[4.4rem] sm:px-5">
          <Logo company={company} tone="light" />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label={data.closeMenuLabel}
            className="grid size-10 place-items-center rounded-full bg-[var(--color-chalk-6)] sm:size-11 text-[var(--color-chalk)] hover:bg-[var(--color-chalk-14)]"
          >
            <Icon name="LuX" className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-3 sm:px-5">
          <ul>
            {data.navLinks.map((link) => {
              const active = isCurrent(link.url, pathname);
              const linkClass = `block flex-1 py-2.5 font-display text-[1.35rem] leading-tight sm:text-[1.5rem] ${
                active ? "italic text-[var(--color-brand-light)]" : "text-[var(--color-chalk)]"
              }`;

              if (link.url === "/services") {
                return (
                  <li key={link.id} className="border-b border-[var(--color-ink-line)]">
                    <div className="flex items-center justify-between gap-3">
                      <Link href={link.url} onClick={() => setMenuOpen(false)} aria-current={active ? "page" : undefined} className={linkClass}>
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        aria-expanded={mobileServicesOpen}
                        aria-controls="mobile-services-menu"
                        aria-label={link.label}
                        className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors ${
                          mobileServicesOpen
                            ? "bg-[var(--color-brand)] text-[var(--color-white)]"
                            : "bg-[var(--color-chalk-6)] text-[var(--color-chalk)] hover:bg-[var(--color-chalk-14)]"
                        }`}
                      >
                        <Icon name="LuChevronDown" className={`size-4 transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                    <div
                      id="mobile-services-menu"
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${mobileServicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden" inert={!mobileServicesOpen}>
                        <ul className="mb-3 space-y-0.5 border-l border-[var(--color-ink-line)] pl-3">
                            {data.specialtyLinks.map((item) => (
                              <li key={item.id}>
                                <Link
                                  href={item.url}
                                  onClick={() => setMenuOpen(false)}
                                  className={`block rounded-lg px-2.5 py-2 font-sans text-[0.9rem] transition-colors ${
                                    isCurrent(item.url, pathname) && pathname !== "/services"
                                      ? "text-[var(--color-brand-light)]"
                                      : "text-[var(--color-chalk-75)] hover:bg-[var(--color-chalk-6)] hover:text-[var(--color-white)]"
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li key={link.id} className="border-b border-[var(--color-ink-line)]">
                  <Link href={link.url} onClick={() => setMenuOpen(false)} aria-current={active ? "page" : undefined} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="shrink-0 space-y-2 border-t border-[var(--color-ink-line)] p-4 sm:space-y-3 sm:p-5">
          <Link href={data.buttonUrl} onClick={() => setMenuOpen(false)} className={`${buttonClass} h-12 w-full gap-2 rounded-full text-[0.98rem]`}>
            {data.buttonText}
            <Icon name="LuArrowRight" className="size-4" />
          </Link>
          <Link
            href={data.urgent.url}
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 py-1 font-sans text-[0.88rem] font-semibold text-[var(--color-brand-light)]"
          >
            <Icon name={data.urgent.icon} className="size-4" />
            <span>{data.urgent.text}</span>
          </Link>
        </div>
      </nav>
    </>
  );
};
