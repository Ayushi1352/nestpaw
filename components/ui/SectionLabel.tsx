import { kicker } from "@/components/ui/classes";

type Props = {
  children: string;
  tone?: "light" | "dark";
  icon?: string;
};

export const SectionLabel = ({ children, tone = "light" }: Props) => (
  <span className={`${kicker} ${tone === "dark" ? "text-[var(--color-accent)]" : "text-[var(--color-accent-deep)]"}`}>
    <span>{children}</span>
  </span>
);
