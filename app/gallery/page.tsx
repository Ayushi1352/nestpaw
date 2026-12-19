import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Gallery } from "@/components/sections/Gallery";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.galleryBreadcrumb?.seo };

export default function GalleryPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.galleryBreadcrumb} globalUI={commonData.globalUI} />
      <Gallery data={sectionData.Gallery?.variants?.PetGallery2} tone="main" />
      <Cta data={sectionData.Cta?.variants?.PetCta1} tone="tint" />
    </main>
  );
}
