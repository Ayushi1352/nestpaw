import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { BreadcrumbData, LindenTemplateData } from "@/types/templates.types";

export const getTemplateData = () => rawData as LindenTemplateData;

export const getSections = () => getTemplateData().categories.PetAnimalSanctuary.sections;

export const getCommon = () => getTemplateData().common;

export const seoFromBreadcrumb = (bc: BreadcrumbData): Metadata => ({
  title: bc.seo.title,
  description: bc.seo.description,
});
