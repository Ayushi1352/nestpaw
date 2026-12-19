import rawData from "@/data/templates.json";
import type { NestpawTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutUs } from "@/components/sections/AboutUs";
import { Services } from "@/components/sections/Services";
import { Plans } from "@/components/sections/Plans";
import { Adoption } from "@/components/sections/Adoption";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Cases } from "@/components/sections/Cases";
import { Stats } from "@/components/sections/Stats";
import { PhotoMosaic } from "@/components/sections/PhotoMosaic";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blogs } from "@/components/sections/Blogs";
import { Cta } from "@/components/sections/Cta";

export default function Home() {
  const templateData: NestpawTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalSanctuary?.sections;
  if (!sectionData) return null;

  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.PetHero1} />
      <AboutUs data={sectionData.AboutUs?.variants?.PetAboutUs1} tone="main" />
      <Services data={sectionData.Services?.variants?.PetServices1} />
      <Plans data={sectionData.Plans?.variants?.PetPlans1} tone="main" />
      <Adoption data={sectionData.Adoption?.variants?.PetAdoption1} tone="tint" />
      <BeforeAfter data={sectionData.BeforeAfter?.variants?.PetBeforeAfter1} />
      <Cases data={sectionData.Cases?.variants?.PetCases1} tone="tint" />
      <Stats data={sectionData.Stats?.variants?.PetStats1} />
      <PhotoMosaic data={sectionData.Gallery?.variants?.PetGallery1} tone="main" />
      <Testimonials data={sectionData.Testimonials?.variants?.PetTestimonials1} tone="tint" />
      <Blogs data={sectionData.Blogs?.variants?.PetBlogs1} tone="main" />
      <Cta data={sectionData.Cta?.variants?.PetCta1} />
    </main>
  );
}
