import { Icon } from "@/components/ui/Icon";

type Props = {
  stars: number;
  label: string;
};

export const Stars = ({ stars, label }: Props) => (
  <div
    role="img"
    aria-label={label}
    className="inline-flex items-center gap-0.5 text-[var(--color-accent)] lg:gap-[0.25rem]"
  >
    {Array.from({ length: 5 }, (_, idx) => (
      <Icon
        key={idx}
        name="LuStar"
        className={`size-3.5 lg:size-[1.2rem] ${idx < stars ? "fill-current" : "opacity-25"}`}
      />
    ))}
  </div>
);
