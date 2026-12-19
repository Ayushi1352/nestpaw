import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/classes";

type Props = {
  submitting: boolean;
  text: string;
  sendingText: string;
};

export const SubmitButton = ({ submitting, text, sendingText }: Props) => (
  <button type="submit" disabled={submitting} className={`${buttonClass} ${buttonSize} w-full`}>
    {submitting ? sendingText : text}
    <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.25rem]`} />
  </button>
);
