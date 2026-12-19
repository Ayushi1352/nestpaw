import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.faqBreadcrumb?.seo };

export default function FaqsPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.faqBreadcrumb} globalUI={commonData.globalUI} />
      <Faq data={sectionData.Faq?.variants?.PetFaq1} tone="main" showButton={false} />
      <Cta data={sectionData.Cta?.variants?.PetCta1} tone="tint" />
    </main>
  );
}
