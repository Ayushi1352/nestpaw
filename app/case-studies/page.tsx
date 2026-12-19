import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CasesFilter } from "@/components/sections/CasesFilter";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.casesBreadcrumb?.seo };

export default function CaseStudiesPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.casesBreadcrumb} globalUI={commonData.globalUI} />
      <CasesFilter data={sectionData.Cases?.variants?.PetCases2} tone="main" />
      <Cta data={sectionData.Cta?.variants?.PetCta1} tone="tint" />
    </main>
  );
}
