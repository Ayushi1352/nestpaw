import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Facilities } from "@/components/sections/Facilities";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.facilities;
export const metadata = seoFromBreadcrumb(bc);

export default function FacilitiesPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <Facilities data={s.Facilities} tone="main" />
      <Cta data={s.Cta} />
    </main>
  );
}
