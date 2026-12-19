/*
  Sizes from 1024px up use rem scaled against the root font-size (min(17.5px, 100vw / 110)),
  so 1024px, 1440px, and 1920px viewports keep the same desktop layout, proportionally scaled.
  Mobile and tablet (< 1024px) use a 17px root font with responsive stacking and zero horizontal overflow.
*/

/** Centered container matching header gutters across every breakpoint */
export const container = "mx-auto max-w-[124rem] px-4 sm:px-6 md:px-10 lg:px-[6rem]";

/** Uniform vertical spacing above and below every section */
export const sectionSpace = "py-[var(--section-gap)]";

/** Heading with its button beside it on desktop; on phones and tablets the button goes under the cards (container, heading row, button) */
export const headStack = "max-lg:flex max-lg:flex-col";
export const headRow = "max-lg:contents lg:flex lg:items-end lg:justify-between lg:gap-6";
export const headButton = "max-lg:order-last max-lg:mt-8 max-lg:self-center";

/** A section's background: white or the light tint */
export const toneClass = (tone: "main" | "tint") => (tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]");

/** Soft, generous photo corner radius */
export const radius = "rounded-[1.75rem] lg:rounded-[2.4rem]";

/** Quiet surface card: no heavy borders, soft tint */
export const cardClass = `bg-[var(--color-bg-card)] ring-1 ring-[var(--color-border)] ${radius}`;

/** Serif display headline size used by section headings; small phones get a smaller size so no heading passes two lines */
export const displayTitle =
  "font-display leading-[1.08] text-[max(min(13vw-0.7rem,2.3rem),min(7vw,3.2rem))] [text-wrap:balance] lg:text-[4.6rem]";

/** Description paragraph size, shared with the hero description */
export const leadText = "font-sans text-[1.04rem] leading-[1.6] lg:text-[1.3rem]";

/** Small overline used above headings */
export const kicker =
  "inline-flex items-center gap-3 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.22em] before:h-px before:w-8 before:bg-current lg:gap-[0.9rem] lg:text-[0.92rem] lg:before:w-[2.6rem]";

/** Form labels and inputs */
export const fieldLabel = "mb-2 block font-sans text-[0.92rem] font-semibold text-[var(--color-ink)] lg:mb-[0.6rem] lg:text-[1.12rem]";

export const fieldClass =
  "block w-full min-w-0 rounded-2xl border border-transparent bg-[var(--color-bg-tint)] px-4 py-3.5 font-sans text-[1rem] text-[var(--color-text)] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-brand)] focus:bg-[var(--color-white)] focus:shadow-[0_0_0_4px_var(--color-brand-12)] lg:rounded-[1.1rem] lg:px-[1.5rem] lg:py-[1.15rem] lg:text-[1.2rem]";

export const darkFieldClass =
  "block w-full min-w-0 rounded-full border border-[var(--color-chalk-14)] bg-[var(--color-chalk-6)] px-5 py-3.5 font-sans text-[1rem] text-[var(--color-chalk)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--color-chalk-55)] focus:border-[var(--color-brand-light)] lg:px-[1.8rem] lg:py-[1.15rem] lg:text-[1.2rem]";

/** Shared pill button dimensions */
export const buttonSize = "h-12 gap-2 rounded-full px-6 text-[0.98rem] lg:h-[4.2rem] lg:gap-[0.7rem] lg:px-[2.3rem] lg:text-[1.18rem]";

const baseButton =
  "group inline-flex items-center justify-center whitespace-nowrap font-sans font-semibold transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80";

/** Primary Verdigris Jade button */
export const buttonClass =
  `${baseButton} bg-[var(--color-brand)] text-[var(--color-white)] hover:bg-[var(--color-ink)]`;

/** Primary button on dark pine-slate surfaces */
export const darkSurfaceButtonClass =
  `${baseButton} bg-[var(--color-brand-light)] text-[var(--color-ink)] hover:bg-[var(--color-white)]`;

/** Warm Oat-Brass secondary CTA button */
export const accentButtonClass =
  `${baseButton} bg-[var(--color-accent)] text-[var(--color-white)] hover:bg-[var(--color-accent-deep)]`;

/** Outlined button on dark pine-slate surfaces */
export const outlineButtonClass =
  `${baseButton} border border-[var(--color-chalk-30)] text-[var(--color-chalk)] hover:border-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-ink)]`;

/** Deep Pine-Slate button on light backgrounds */
export const darkButtonClass =
  `${baseButton} bg-[var(--color-ink)] text-[var(--color-white)] hover:bg-[var(--color-brand)]`;

/** Outlined button on light backgrounds */
export const lightOutlineButtonClass =
  `${baseButton} border border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-white)]`;

/** Arrow inside a button: a small circle that nudges on hover */
export const buttonArrow = "shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45";

/** Text link with animated underline */
export const textLink =
  "group inline-flex items-center gap-2 font-sans font-semibold text-[var(--color-ink)] [background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] transition-[background-size,color] duration-300 hover:bg-[length:100%_1px] hover:text-[var(--color-brand)]";

/** Filter pills */
export const pillClass = (selected: boolean) =>
  `shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 font-sans text-[0.94rem] font-semibold transition-colors lg:px-[1.8rem] lg:py-[0.85rem] lg:text-[1.14rem] ${
    selected
      ? "bg-[var(--color-ink)] text-[var(--color-white)]"
      : "bg-[var(--color-bg-tint)] text-[var(--color-text-soft)] hover:bg-[var(--color-brand-soft)] hover:text-[var(--color-brand-deep)]"
  }`;
