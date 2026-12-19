import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Adoption } from "@/components/sections/Adoption";
import { Process } from "@/components/sections/Process";
import { AdoptionIncludes } from "@/components/sections/AdoptionIncludes";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.adoption;
export const metadata = seoFromBreadcrumb(bc);

export default function AdoptionPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <Adoption data={s.Adoption} tone="main" />
      <Process data={s.Process} tone="tint" />
      <AdoptionIncludes
        data={s.AdoptionIncludes}
        button={{ text: s.Adoption.adoptButtonText, url: s.Adoption.adoptButtonUrl }}
        tone="main"
      />
      <Cta data={s.Cta} />
    </main>
  );
}
