import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CasesFilter } from "@/components/sections/CasesFilter";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.cases;
export const metadata = seoFromBreadcrumb(bc);

export default function CaseStudiesPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <CasesFilter data={s.Cases} tone="main" />
      <Cta data={s.Cta} />
    </main>
  );
}
