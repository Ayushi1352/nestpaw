import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Testimonials } from "@/components/sections/Testimonials";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.reviews;
export const metadata = seoFromBreadcrumb(bc);

export default function ReviewsPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <Testimonials data={s.Testimonials} tone="main" />
      <Cta data={s.Cta} />
    </main>
  );
}
