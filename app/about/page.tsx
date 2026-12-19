import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { AboutUs } from "@/components/sections/AboutUs";
import { Stats } from "@/components/sections/Stats";
import { Values } from "@/components/sections/Values";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.aboutBreadcrumb?.seo };

export default function AboutPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.aboutBreadcrumb} globalUI={commonData.globalUI} />
      <AboutUs data={sectionData.AboutUs?.variants?.PetAboutUs1} tone="main" showButton={false} />
      <Stats data={sectionData.Stats?.variants?.PetStats1} />
      <Values data={sectionData.Values?.variants?.PetValues1} tone="main" />
      <Cta data={sectionData.Cta?.variants?.PetCta1} />
    </main>
  );
}
