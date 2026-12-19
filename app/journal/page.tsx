import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { Newsletter } from "@/components/sections/Newsletter";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.journalBreadcrumb?.seo };

export default function JournalPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.journalBreadcrumb} globalUI={commonData.globalUI} />
      <BlogGrid data={sectionData.BlogGrid?.variants?.PetBlogGrid1} tone="main" />
      <Newsletter data={sectionData.Newsletter?.variants?.PetNewsletter1} tone="tint" />
    </main>
  );
}
