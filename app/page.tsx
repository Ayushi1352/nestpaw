import rawData from "@/data/templates.json";
import type { LindenTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { Services } from "@/components/sections/Services";
import { AboutUs } from "@/components/sections/AboutUs";
import { Adoption } from "@/components/sections/Adoption";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Plans } from "@/components/sections/Plans";
import { Cases } from "@/components/sections/Cases";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blogs } from "@/components/sections/Blogs";
import { Cta } from "@/components/sections/Cta";
import { PhotoMosaic } from "@/components/sections/PhotoMosaic";
import { Stats } from "@/components/sections/Stats";

export default function HomePage() {
  const root = rawData as LindenTemplateData;
  const s = root.categories.PetAnimalSanctuary.sections;

  return (
    <main className="flex-1">
      <HeroSection data={s.Hero} />
      <AboutUs data={s.AboutUs} tone="main" />
      <Services data={s.Services} limit={6} />
      <Plans data={s.Plans} tone="main" />
      <Adoption data={s.Adoption} tone="tint" limit={3} />
      <BeforeAfter data={s.BeforeAfter} />
      <Cases data={s.Cases} tone="tint" limit={3} />
      <Stats data={s.Stats} />
      <PhotoMosaic data={s.Gallery} tone="main" />
      <Testimonials data={s.Testimonials} tone="tint" limit={3} />
      <Blogs data={s.Blogs} tone="main" limit={3} />
      <Cta data={s.Cta} />
    </main>
  );
}
