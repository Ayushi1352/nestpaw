import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Process } from "@/components/sections/Process";
import { Why } from "@/components/sections/Why";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.howItWorksBreadcrumb?.seo };

export default function HowItWorksPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.howItWorksBreadcrumb} globalUI={commonData.globalUI} />
      <Process data={sectionData.Process?.variants?.PetProcess1} tone="tint" showButton={false} />
      <Why data={sectionData.Why?.variants?.PetWhy1} tone="main" />
      <Cta data={sectionData.Cta?.variants?.PetCta1} />
    </main>
  );
}
