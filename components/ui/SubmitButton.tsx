import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/classes";

type Props = {
  submitting: boolean;
  label: string;
  sendingLabel: string;
  className?: string;
};

export const SubmitButton = ({ submitting, label, sendingLabel, className = "w-full" }: Props) => (
  <button type="submit" disabled={submitting} className={`${buttonClass} ${buttonSize} ${className}`}>
    {submitting ? sendingLabel : label}
    <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.25rem]`} />
  </button>
);
