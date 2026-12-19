import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Booking } from "@/components/sections/Booking";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.bookBreadcrumb?.seo };

export default function BookAVisitPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.bookBreadcrumb} globalUI={commonData.globalUI} />
      <Booking data={sectionData.Booking?.variants?.PetBooking1} tone="tint" />
    </main>
  );
}
