import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type Props = {
  company: CompanyData;
  tone?: "dark" | "light";
};

export const Logo = ({ company, tone = "dark" }: Props) => (
  <Image
    src={tone === "light" ? company.logoLight : company.logo}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    priority
    className="h-9 w-auto lg:h-[3.5rem]"
  />
);
