import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Process } from "@/components/sections/Process";
import { Why } from "@/components/sections/Why";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.howItWorks;
export const metadata = seoFromBreadcrumb(bc);

export default function HowItWorksPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <Process data={{ ...s.Process, button: undefined }} tone="tint" />
      <Why data={s.Why} tone="main" />
      <Cta data={s.Cta} />
    </main>
  );
}
