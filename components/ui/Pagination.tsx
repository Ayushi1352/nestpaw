"use client";

import { Icon } from "@/components/ui/Icon";
import { fill } from "@/components/ui/text";
import type { PaginationData } from "@/types/templates.types";

type Props = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  labels: PaginationData;
};

export const Pagination = ({ page, totalPages, onChange, labels }: Props) => {
  if (totalPages <= 1) return null;

  const btnBase =
    "grid size-11 place-items-center rounded-full border border-[var(--color-border-strong)] font-sans text-[0.92rem] font-semibold transition-colors lg:size-[3.6rem]  lg:text-[1.15rem]";

  return (
    <nav aria-label={labels.label} className="mt-8 flex items-center justify-center gap-2 lg:mt-[3rem] lg:gap-[0.75rem]">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        aria-label={labels.previousLabel}
        className={`${btnBase} text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <Icon name="LuChevronLeft" className="size-4 lg:size-[1.3rem]" />
      </button>

      {Array.from({ length: totalPages }, (_, idx) => {
        const num = idx + 1;
        const active = num === page;
        return (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            aria-label={fill(labels.pageLabel, { page: num })}
            aria-current={active ? "page" : undefined}
            className={`${btnBase} ${
              active
                ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-white)]"
                : "bg-transparent text-[var(--color-text-soft)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
            }`}
          >
            {num}
          </button>
        );
      })}

      <button
        type="button"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        aria-label={labels.nextLabel}
        className={`${btnBase} text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <Icon name="LuChevronRight" className="size-4 lg:size-[1.3rem]" />
      </button>
    </nav>
  );
};
