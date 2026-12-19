import rawData from "@/data/templates.json";
import type { LindenTemplateData } from "@/types/templates.types";
import { NotFound } from "@/components/sections/NotFound";

export default function NotFoundPage() {
  const root = rawData as LindenTemplateData;
  return (
    <main className="flex flex-1 flex-col">
      <NotFound data={root.categories.PetAnimalSanctuary.sections.NotFound} />
    </main>
  );
}
