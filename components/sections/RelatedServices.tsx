import type { RelatedServicesData, ServiceItem } from "@/types/templates.types";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { container, displayTitle, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: RelatedServicesData;
  services?: ServiceItem[];
  detailsText: string;
};

/** Other services, picked by id: the title, then three cards in a row from 1024px up (two on tablets, one on phones) */
export const RelatedServices = ({ data, services = [], detailsText }: Props) => {
  if (!data) return null;
  const items = data.serviceIds.map((id) => services.find((item) => item.id === id)).filter((item) => item !== undefined);

  return (
    <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
      <div className={container}>
        <h2 className={`${displayTitle} text-[var(--color-ink)]`}>
          {data.title} <em className="hl text-[var(--color-brand)]">{data.titleHighlight}</em>
        </h2>
        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem]">
          {items.map((item, idx) => (
            <ServiceCard key={item.id} item={item} detailsText={detailsText} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
