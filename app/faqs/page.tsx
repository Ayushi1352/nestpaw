import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.faq;
export const metadata = seoFromBreadcrumb(bc);

export default function FaqPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <Faq data={{ ...s.Faq, button: undefined }} tone="main" />
      <Cta data={s.Cta} tone="tint" />
    </main>
  );
}
