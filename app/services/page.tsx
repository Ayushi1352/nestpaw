import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServicesFilter } from "@/components/sections/ServicesFilter";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.services;
export const metadata = seoFromBreadcrumb(bc);

export default function ServicesPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <ServicesFilter data={s.Services} tone="main" />
      <Cta data={s.Cta} />
    </main>
  );
}
