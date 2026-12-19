import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { ServiceIncludes } from "@/components/sections/ServiceIncludes";
import { Cta } from "@/components/sections/Cta";
import { slugsOf } from "@/components/ui/links";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

// One common detail page for every service: every card links to /services/service-details, the only slug.
const bc = getCommon().breadcrumbs.serviceDetail;
export const metadata = seoFromBreadcrumb(bc);

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf(getSections().Services.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const common = getCommon();
  const s = getSections();
  const [service, ...others] = s.Services.items;
  if (!service) notFound();

  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <ServiceDetail
        service={service}
        related={others.slice(0, 3)}
        afterProtocol={
          service.includes && <ServiceIncludes data={service.includes} duration={service.duration} price={service.priceRange} />
        }
      />
      <Cta data={s.Cta} tone="main" />
    </main>
  );
}
