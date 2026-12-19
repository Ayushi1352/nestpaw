import type { CaseItem, RelatedCasesData } from "@/types/templates.types";
import { CaseCard } from "@/components/ui/CaseCard";
import { container, displayTitle, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: RelatedCasesData;
  cases?: CaseItem[];
  detailsText: string;
};

/** Other case studies, picked by id: the title, then three cards in a row from 1024px up (two on tablets, one on phones) */
export const RelatedCases = ({ data, cases = [], detailsText }: Props) => {
  if (!data) return null;
  const items = data.caseIds.map((id) => cases.find((item) => item.id === id)).filter((item) => item !== undefined);

  return (
    <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
      <div className={container}>
        <h2 className={`${displayTitle} text-[var(--color-ink)]`}>
          {data.title} <em className="hl text-[var(--color-brand)]">{data.titleHighlight}</em>
        </h2>
        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem]">
          {items.map((item, idx) => (
            <CaseCard key={item.id} item={item} detailsText={detailsText} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
