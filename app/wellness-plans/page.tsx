import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Plans } from "@/components/sections/Plans";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.plansBreadcrumb?.seo };

export default function WellnessPlansPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.plansBreadcrumb} globalUI={commonData.globalUI} />
      <Plans data={sectionData.Plans?.variants?.PetPlans1} tone="main" />
      <Faq data={sectionData.Faq?.variants?.PetFaq1} tone="tint" limit={3} />
      <Cta data={sectionData.Cta?.variants?.PetCta1} />
    </main>
  );
}
