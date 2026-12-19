"use client";

import Link from "next/link";
import { useState } from "react";
import type { FaqData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, darkButtonClass, sectionSpace } from "@/components/ui/classes";

type Props = {
  data: FaqData;
  tone?: "main" | "tint";
  limit?: number;
};

export const Faq = ({ data, tone = "main", limit }: Props) => {
  const visible = limit ? data.items.slice(0, limit) : data.items;
  const [openId, setOpenId] = useState<string>(visible[0]?.id ?? "");

  return (
    <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
      <div className={`${container} max-w-[66rem]`}>
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            align="center"
            label={data.label}
            title={data.title}
            titleHighlight={data.titleHighlight}
            text={data.text}
          />
        </div>

        <div className="mt-10 border-t border-[var(--color-ink)] lg:mt-[2.6rem]">
          {visible.map((item, idx) => {
            const open = openId === item.id;
            return (
              <div
                key={item.id}
                className={"border-b border-[var(--color-border-strong)]"}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? "" : item.id)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left lg:py-[1.8rem]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="font-display text-[1rem] text-[var(--color-accent)] lg:text-[1.3rem]">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-[1.25rem] leading-[1.3] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand)] lg:text-[1.85rem]">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors lg:size-[3.2rem] ${
                      open
                        ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-[var(--color-white)]"
                        : "border-[var(--color-ink)] text-[var(--color-ink)]"
                    }`}
                  >
                    <Icon name="LuPlus" className={`size-4 transition-transform duration-200 lg:size-[1.15rem] ${open ? "rotate-45" : ""}`} />
                  </span>
                </button>
                {open && (
                  <div className="pb-6 pl-9 pr-12 lg:pb-[2rem] lg:pl-[3.2rem] lg:pr-[5rem]">
                    <p className="font-sans text-[0.98rem] leading-[1.65] text-[var(--color-text-soft)] lg:text-[1.22rem]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {data.button && (
          <div className="mt-10 flex justify-center lg:mt-[3rem]">
            <Link href={data.button.url} className={`${darkButtonClass} ${buttonSize}`}>
              {data.button.text}
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
