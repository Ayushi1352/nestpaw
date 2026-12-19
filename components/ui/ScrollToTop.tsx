"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type Props = {
  children: ReactNode;
  label?: string;
};

export const ScrollToTop = ({ children, label = "Back to top" }: Props) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {children}
      <button
        type="button"
        aria-label={label}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-white)] shadow-[0_6px_20px_var(--color-shadow)] transition-all duration-300 hover:bg-[var(--color-brand)] lg:bottom-[2.4rem] lg:right-[2.4rem] lg:size-[3.6rem] ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <Icon name="LuArrowUp" className="size-4 lg:size-[1.4rem]" />
      </button>
    </>
  );
};
