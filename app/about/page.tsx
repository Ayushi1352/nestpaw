import { Breadcrumb } from "@/components/common/Breadcrumb";
import { AboutUs } from "@/components/sections/AboutUs";
import { Stats } from "@/components/sections/Stats";
import { Values } from "@/components/sections/Values";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.about;
export const metadata = seoFromBreadcrumb(bc);

export default function AboutPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <AboutUs data={s.AboutUs} tone="main" showButton={false} />
      <Stats data={s.Stats} tone="tint" />
      <Values data={s.Values} tone="main" />
      <Cta data={s.Cta} />
    </main>
  );
}
