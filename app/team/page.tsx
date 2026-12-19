import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Team } from "@/components/sections/Team";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.team;
export const metadata = seoFromBreadcrumb(bc);

export default function TeamPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <Team data={s.Team} tone="main" />
      <Cta data={s.Cta} />
    </main>
  );
}
