"use client";

import { useState, type FormEvent } from "react";
import type { NewsletterData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { darkSurfaceButtonClass, buttonSize, container, darkFieldClass, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data: NewsletterData;
  tone?: "main" | "tint";
};

export const Newsletter = ({ data, tone = "main" }: Props) => {
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
      <div className={container}>
        <div className={`relative overflow-hidden bg-[var(--color-ink)] p-7 text-[var(--color-white)] sm:p-10 lg:p-[4.4rem] ${radius}`}>
          <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[3rem]">
            <SectionHeading
              tone="dark"
              label={data.label}
              title={data.title}
              titleHighlight={data.titleHighlight}
              text={data.text}
            />

            {done ? (
              <div className="flex items-center gap-3 rounded-full bg-[var(--color-ink-card)] px-6 py-4 text-[var(--color-brand-light)] lg:p-[1.5rem]">
                <Icon name="LuCheck" className="size-5 shrink-0 lg:size-[1.5rem]" />
                <p className="font-sans text-[0.95rem] font-medium lg:text-[1.16rem]">{data.successMessage}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  placeholder={data.placeholder}
                  aria-label={data.placeholder}
                  className={`${darkFieldClass} flex-1`}
                />
                <button type="submit" className={`${darkSurfaceButtonClass} ${buttonSize} shrink-0`}>
                  {data.buttonLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
