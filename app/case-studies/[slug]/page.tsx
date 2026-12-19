import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CaseDetail } from "@/components/sections/CaseDetail";
import { CaseSummary } from "@/components/sections/CaseSummary";
import { Faq } from "@/components/sections/Faq";
import { RelatedCases } from "@/components/sections/RelatedCases";
import { Cta } from "@/components/sections/Cta";

// One common detail page for every case: every card links to /case-studies/case-details, the only slug.
export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.caseDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as NestpawTemplateData).categories.PetAnimalSanctuary.sections.Cases?.variants?.PetCases2?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function CaseDetailsPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;
  const casesData = sectionData.Cases?.variants?.PetCases2;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.caseDetailBreadcrumb} globalUI={commonData.globalUI} />
      <CaseDetail data={sectionData.CaseDetail?.variants?.PetCaseDetail1} />
      <CaseSummary data={sectionData.CaseSummary?.variants?.PetCaseSummary1} />
      <Faq data={sectionData.Faq?.variants?.PetFaq2} tone="main" />
      <RelatedCases data={sectionData.RelatedCases?.variants?.PetRelatedCases1} cases={casesData?.items} detailsText={casesData?.detailsText ?? ""} />
      <Cta data={sectionData.Cta?.variants?.PetCta1} tone="main" />
    </main>
  );
}
