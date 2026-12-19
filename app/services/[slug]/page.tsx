import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { ServiceSteps } from "@/components/sections/ServiceSteps";
import { ServiceIncludes } from "@/components/sections/ServiceIncludes";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { Cta } from "@/components/sections/Cta";

// One common detail page for every service: every card links to /services/service-details, the only slug.
export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.serviceDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as NestpawTemplateData).categories.PetAnimalSanctuary.sections.Services?.variants?.PetServices2?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function ServiceDetailsPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;
  const servicesData = sectionData.Services?.variants?.PetServices2;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.serviceDetailBreadcrumb} globalUI={commonData.globalUI} />
      <ServiceOverview data={sectionData.ServiceOverview?.variants?.PetServiceOverview1} />
      <ServiceSteps data={sectionData.ServiceSteps?.variants?.PetServiceSteps1} />
      <ServiceIncludes data={sectionData.ServiceIncludes?.variants?.PetServiceIncludes1} />
      <RelatedServices data={sectionData.RelatedServices?.variants?.PetRelatedServices1} services={servicesData?.items} detailsText={servicesData?.detailsText ?? ""} />
      <Cta data={sectionData.Cta?.variants?.PetCta1} tone="main" />
    </main>
  );
}
