import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { Newsletter } from "@/components/sections/Newsletter";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.journal;
export const metadata = seoFromBreadcrumb(bc);

export default function JournalPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <BlogGrid data={s.Blogs} tone="main" />
      <Newsletter data={s.Newsletter} tone="tint" />
    </main>
  );
}
