import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BookingForm } from "@/components/sections/BookingForm";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.book;
export const metadata = seoFromBreadcrumb(bc);

export default function BookAppointmentPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <BookingForm data={s.Booking} tone="tint" />
    </main>
  );
}
