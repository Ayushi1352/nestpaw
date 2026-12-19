import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Plans } from "@/components/sections/Plans";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.plans;
export const metadata = seoFromBreadcrumb(bc);

export default function WellnessPlansPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <Plans data={s.Plans} tone="main" />
      <Faq data={s.Faq} tone="tint" limit={3} />
      <Cta data={s.Cta} />
    </main>
  );
}
