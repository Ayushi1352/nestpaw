import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogDetail } from "@/components/sections/BlogDetail";
import { ArticleSigns } from "@/components/sections/ArticleSigns";
import { DosDonts } from "@/components/sections/DosDonts";
import { RelatedBlogs } from "@/components/sections/RelatedBlogs";
import { Newsletter } from "@/components/sections/Newsletter";

// One common detail page for every article: every card links to /journal/journal-details, the only slug.
export const metadata: Metadata = { ...(rawData as NestpawTemplateData).common.journalDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as NestpawTemplateData).categories.PetAnimalSanctuary.sections.BlogGrid?.variants?.PetBlogGrid1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function JournalDetailsPage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;
  const blogsData = sectionData.BlogGrid?.variants?.PetBlogGrid1;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.journalDetailBreadcrumb} globalUI={commonData.globalUI} />
      <BlogDetail data={sectionData.BlogDetail?.variants?.PetBlogDetail1} />
      <ArticleSigns data={sectionData.ArticleSigns?.variants?.PetArticleSigns1} />
      <DosDonts data={sectionData.DosDonts?.variants?.PetDosDonts1} />
      <RelatedBlogs data={sectionData.RelatedBlogs?.variants?.PetRelatedBlogs1} blogs={blogsData?.items} readMoreText={blogsData?.readMoreText ?? ""} />
      <Newsletter data={sectionData.Newsletter?.variants?.PetNewsletter1} tone="main" />
    </main>
  );
}
