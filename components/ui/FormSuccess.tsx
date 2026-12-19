import { Icon } from "@/components/ui/Icon";
import { buttonClass, buttonSize } from "@/components/ui/classes";

type Props = {
  title: string;
  message: string;
  resetLabel: string;
  onReset: () => void;
};

export const FormSuccess = ({ title, message, resetLabel, onReset }: Props) => (
  <div className="rounded-[1.5rem] bg-[var(--color-ok-soft)] p-8 text-center lg:rounded-[2rem] lg:p-[3.4rem]">
    <div className="mx-auto grid size-14 place-items-center rounded-full bg-[var(--color-ok)] text-[var(--color-white)] lg:size-[4.2rem]">
      <Icon name="LuCheck" className="size-6 lg:size-[2rem]" />
    </div>
    <h3 className="mt-4 font-display text-[1.8rem] text-[var(--color-ink)] lg:mt-[1.4rem] lg:text-[2.6rem]">
      {title}
    </h3>
    <p className="mx-auto mt-2 max-w-[34rem] font-sans text-[0.95rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.2rem]">
      {message}
    </p>
    <button type="button" onClick={onReset} className={`${buttonClass} ${buttonSize} mt-5 lg:mt-[1.8rem]`}>
      {resetLabel}
    </button>
  </div>
);
