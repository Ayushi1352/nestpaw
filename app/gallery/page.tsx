import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Gallery } from "@/components/sections/Gallery";
import { Cta } from "@/components/sections/Cta";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.gallery;
export const metadata = seoFromBreadcrumb(bc);

export default function GalleryPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <Gallery data={s.Gallery} tone="main" />
      <Cta data={s.Cta} tone="tint" />
    </main>
  );
}
