import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.servicesBreadcrumb?.seo };

export default function ServicesPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.servicesBreadcrumb} globalUI={commonData.globalUI} />
      <ServicesGrid data={sectionData.Services?.variants?.PetServices2} tone="main" />
      <Cta data={sectionData.Cta?.variants?.PetCta1} tone="tint" />
    </main>
  );
}
