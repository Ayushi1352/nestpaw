import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Adoption } from "@/components/sections/Adoption";
import { Process } from "@/components/sections/Process";
import { AdoptionIncludes } from "@/components/sections/AdoptionIncludes";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.adoptionBreadcrumb?.seo };

export default function AdoptionPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.adoptionBreadcrumb} globalUI={commonData.globalUI} />
      <Adoption data={sectionData.Adoption?.variants?.PetAdoption2} tone="main" />
      <Process data={sectionData.Process?.variants?.PetProcess1} tone="tint" />
      <AdoptionIncludes data={sectionData.AdoptionIncludes?.variants?.PetAdoptionIncludes1} tone="main" />
      <Cta data={sectionData.Cta?.variants?.PetCta1} />
    </main>
  );
}
