import { Icon } from "@/components/ui/Icon";

type Props = {
  rating: number;
  label?: string;
  className?: string;
};

export const Stars = ({ rating, label, className = "" }: Props) => (
  <div
    role="img"
    aria-label={label ?? `${rating} out of 5 stars`}
    className={`inline-flex items-center gap-0.5 text-[var(--color-accent)] lg:gap-[0.25rem] ${className}`}
  >
    {Array.from({ length: 5 }, (_, idx) => (
      <Icon
        key={idx}
        name="LuStar"
        className={`size-3.5 lg:size-[1.2rem] ${idx < Math.round(rating) ? "fill-current" : "opacity-25"}`}
      />
    ))}
  </div>
);
