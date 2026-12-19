import { Breadcrumb } from "@/components/common/Breadcrumb";
import { LegalContent } from "@/components/sections/LegalContent";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.terms;
export const metadata = seoFromBreadcrumb(bc);

export default function TermsPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <LegalContent data={s.Terms} />
    </main>
  );
}
