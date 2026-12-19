import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import rawData from "@/data/templates.json";
import type { LinkItem, NestpawTemplateData } from "@/types/templates.types";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import "./globals.css";

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  fallback: ["Arial", "sans-serif"],
  variable: "--font-body",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  fallback: ["Georgia", "serif"],
  variable: "--font-serif",
});

const templateData: NestpawTemplateData = rawData;
const sectionData = templateData.categories.PetAnimalSanctuary.sections;
const commonData = templateData.common;
const headerData = sectionData.Header?.variants?.PetHeader1;
// Every page the header links to and the footer's extra pages, so the footer's lists can pick theirs by id
const footerLinks: LinkItem[] = [...(headerData?.navLinks ?? []), ...commonData.Footer.extraLinks];

const fontVariables = {
  "--font-primary": commonData.theme.fonts.primary,
  "--font-display": commonData.theme.fonts.display,
} as CSSProperties;

export const metadata: Metadata = {
  title: {
    default: commonData.metadata.title,
    template: `%s | ${commonData.metadata.siteName}`,
  },
  description: commonData.metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={commonData.metadata.lang}
      style={fontVariables}
      data-scroll-behavior="smooth"
      className={`${body.variable} ${serif.variable} h-full text-[17px] lg:text-[length:min(17.5px,calc(100vw/110))] scroll-smooth antialiased [&_:where(a[href],button:not(:disabled),select,summary,label[for],[role=button])]:cursor-pointer motion-reduce:scroll-auto motion-reduce:[&_*]:!duration-[0.01ms] motion-reduce:[&_*]:![animation-play-state:paused]`}
    >
      <body className="min-h-full bg-[var(--color-bg-main)] font-sans text-[var(--color-text)] selection:bg-[var(--color-brand)] selection:text-[var(--color-white)]">
        <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[var(--color-bg-main)] [--section-gap:44px] lg:[--section-gap:4.4rem]">
          <Header data={headerData} company={commonData.company} />
          <ScrollToTop label={commonData.globalUI.scrollToTopLabel}>
            {children}
            <ScrollReveal />
          </ScrollToTop>
          <Footer data={commonData.Footer} company={commonData.company} links={footerLinks} />
        </div>
      </body>
    </html>
  );
}
