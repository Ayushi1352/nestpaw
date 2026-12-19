import { SectionLabel } from "@/components/ui/SectionLabel";
import { displayTitle, leadText } from "@/components/ui/classes";

type Props = {
  label: string;
  title: string;
  titleHighlight?: string;
  text?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  icon?: string;
  as?: "h1" | "h2";
};

export const SectionHeading = ({
  label,
  title,
  titleHighlight,
  text,
  align = "left",
  tone = "light",
  as: Tag = "h2",
}: Props) => {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div className={centered ? "mx-auto max-w-[52rem] text-center" : "max-w-[50rem]"}>
      <SectionLabel tone={tone}>{label}</SectionLabel>
      <Tag className={`mt-4 lg:mt-[1.4rem] ${displayTitle} ${dark ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}>
        {title}{" "}
        {titleHighlight && (
          <em className={`hl ${dark ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand)]"}`}>{titleHighlight}</em>
        )}
      </Tag>
      {text && (
        <p
          className={`mt-4 max-w-[38rem] lg:mt-[1.4rem] ${leadText} ${
            centered ? "mx-auto" : ""
          } ${dark ? "text-[var(--color-chalk-75)]" : "text-[var(--color-text-soft)]"}`}
        >
          {text}
        </p>
      )}
    </div>
  );
};
