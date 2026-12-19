import Link from "next/link";
import type { CompanyData, FooterData, LinkItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { container, leadText } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data: FooterData;
  company: CompanyData;
  links: LinkItem[];
  navLinks: LinkItem[];
};

const heading = "font-sans text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)] lg:text-[0.9rem]";

export const Footer = ({ data, company, links, navLinks }: Props) => {
  const linkMap = new Map(links.map((item) => [item.id, item]));
  const groupUrls = new Set(data.linkGroups.flatMap((g) => g.linkIds.map((id) => linkMap.get(id)?.url)));
  const quickLinks = navLinks.filter((link) => !groupUrls.has(link.url)).slice(0, 6);
  const contacts = company.contactItems.filter((item) => data.contactIds.includes(item.id));

  return (
    <footer className="bg-[var(--color-ink-deep)] text-[var(--color-chalk-75)]">
      <div className={`${container} grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(2,minmax(0,0.9fr))_1.3fr] lg:gap-[2.6rem] lg:py-[4rem]`}>
        {/* Brand */}
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <Logo company={company} tone="light" />
          <p className={`mt-4 max-w-[24rem] text-[var(--color-chalk-75)] lg:mt-[1.2rem] ${leadText}`}>{data.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2 lg:mt-[1.4rem] lg:gap-[0.6rem]">
            <span className="sr-only">{data.socialLabel}</span>
            {data.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                aria-label={social.label}
                {...external(social.url)}
                className="grid size-10 place-items-center rounded-full border border-[var(--color-ink-line)] text-[var(--color-chalk)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-white)] lg:size-[2.9rem]"
              >
                <Icon name={social.icon} className="size-4 lg:size-[1.1rem]" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links from the navbar */}
        <div className="min-w-0">
          <p className={heading}>Quick Links</p>
          <ul className="mt-4 space-y-2.5 lg:mt-[1.2rem] lg:space-y-[0.75rem]">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <Link href={link.url} className="font-sans text-[1rem] text-[var(--color-chalk-75)] transition-colors hover:text-[var(--color-white)] lg:text-[1.2rem]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Link columns */}
        {data.linkGroups.map((group) => (
          <div key={group.id} className="min-w-0">
            <p className={heading}>{group.title}</p>
            <ul className="mt-4 space-y-2.5 lg:mt-[1.2rem] lg:space-y-[0.75rem]">
              {group.linkIds.map((id) => {
                const link = linkMap.get(id);
                if (!link) return null;
                return (
                  <li key={link.id}>
                    <Link href={link.url} className="font-sans text-[1rem] text-[var(--color-chalk-75)] transition-colors hover:text-[var(--color-white)] lg:text-[1.2rem]">
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div className="min-w-0">
          <p className={heading}>{data.contactTitle}</p>
          <ul className="mt-4 space-y-4 lg:mt-[1.2rem] lg:space-y-[1.1rem]">
            {contacts.map((item) => {
              const body = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-ink-card)] text-[var(--color-accent)] transition-colors group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-white)] lg:size-[2.9rem]">
                    <Icon name={item.icon} className="size-4 lg:size-[1.1rem]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-sans text-[0.78rem] text-[var(--color-chalk-55)] lg:text-[0.92rem]">{item.title}</span>
                    <span className="block font-sans text-[0.98rem] font-medium leading-snug text-[var(--color-white)] lg:text-[1.14rem]">{item.lines.join(", ")}</span>
                  </span>
                </>
              );
              return (
                <li key={item.id}>
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} className="group flex items-center gap-3 lg:gap-[0.9rem]">
                      {body}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-3 lg:gap-[0.9rem]">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--color-ink-line)]">
        <div className={`${container} flex flex-col gap-2 py-5 font-sans text-[0.84rem] text-[var(--color-chalk-55)] sm:flex-row sm:items-center sm:justify-between lg:py-[1.4rem] lg:text-[0.98rem]`}>
          <p>
            {data.copyrightText}
            {data.poweredBy && (
              <>
                {" "}
                {data.poweredBy.label}{" "}
                <a href={data.poweredBy.url} {...external(data.poweredBy.url)} className="font-semibold text-[var(--color-white)] transition-colors hover:text-[var(--color-accent)]">
                  {data.poweredBy.text}
                </a>
              </>
            )}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:gap-x-[2rem]">
            {data.bottomLinks.map((link) => (
              <li key={link.id}>
                <Link href={link.url} className="transition-colors hover:text-[var(--color-white)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
