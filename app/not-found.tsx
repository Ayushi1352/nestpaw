import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { NotFound } from "@/components/sections/NotFound";

export const metadata: Metadata = { ...(rawData as NestpawTemplateData).categories.PetAnimalSanctuary.sections.NotFound?.variants?.PetNotFound1?.seo };

export default function NotFoundPage() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  if (!sectionData) return null;

  return (
    <main className="flex flex-1 flex-col">
      <NotFound data={sectionData.NotFound?.variants?.PetNotFound1} />
    </main>
  );
}
