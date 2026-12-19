import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Contact } from "@/components/sections/Contact";
import { LocationMap } from "@/components/sections/LocationMap";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.contact;
export const metadata = seoFromBreadcrumb(bc);

export default function ContactPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <Contact data={s.Contact} company={common.company} tone="tint" />
      <LocationMap data={s.LocationMap} tone="main" />
    </main>
  );
}
