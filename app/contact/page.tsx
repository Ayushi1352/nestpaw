import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Contact } from "@/components/sections/Contact";
import { LocationMap } from "@/components/sections/LocationMap";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.contactBreadcrumb?.seo };

export default function ContactPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.contactBreadcrumb} globalUI={commonData.globalUI} />
      <Contact data={sectionData.Contact?.variants?.PetContact1} form={sectionData.EnquiryForm?.variants?.PetEnquiryForm1} company={commonData.company} tone="tint" />
      <LocationMap data={sectionData.LocationMap?.variants?.PetLocationMap1} tone="main" />
    </main>
  );
}
