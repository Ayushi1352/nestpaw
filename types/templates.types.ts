export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
  siteName: string;
}

export interface SeoData {
  title: string;
  description: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ButtonData {
  text: string;
  url: string;
}

export interface HeadingData {
  label: string;
  title: string;
  titleHighlight: string;
  text?: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface IconCardItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface TextCardItem {
  id: string;
  title: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OptionItem {
  id: string;
  label: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  navLinks: LinkItem[];
  specialtyLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  urgent: {
    icon: string;
    text: string;
    url: string;
  };
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  description: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  extraLinks: LinkItem[];
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  bottomLinks: LinkItem[];
  copyrightText: string;
  poweredBy: {
    label: string;
    text: string;
    url: string;
  };
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  url?: string;
}

export interface BreadcrumbData {
  title: string;
  seo: SeoData;
  paths: BreadcrumbPath[];
}

export interface GlobalUIData {
  breadcrumbLabel: string;
  breadcrumbImage: string;
  breadcrumbImageAlt: string;
  scrollToTopLabel: string;
}

export interface HeroSlide {
  id: string;
  label: string;
  title: string;
  titleHighlight: string;
  text: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  detail: string;
}

export interface HeroData {
  slides: HeroSlide[];
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  showLabel: string;
}

export interface AboutUsData extends HeadingData {
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  badge: {
    value: string;
    label: string;
  };
  features: {
    id: string;
    icon: string;
    title: string;
  }[];
  buttonText: string;
  buttonUrl: string;
}

export interface StatsData {
  label: string;
  image: string;
  items: {
    id: string;
    icon: string;
    value: string;
    label: string;
  }[];
}

export interface PaginationData {
  label: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
}

export interface ServiceIncludesData extends HeadingData {
  items: IconCardItem[];
  facts: StatItem[];
  buttonText: string;
  buttonUrl: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  duration: string;
  priceRange: string;
  image: string;
  imageAlt: string;
  url: string;
}

export interface ServicesData extends HeadingData {
  detailsText: string;
  buttonText?: string;
  buttonUrl?: string;
  pagination?: PaginationData;
  items: ServiceItem[];
}

export interface ServiceOverviewData {
  icon: string;
  label: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  badge: {
    value: string;
    label: string;
  };
  highlights: string[];
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
}

export interface ServiceStepsData {
  title: string;
  titleHighlight: string;
  steps: TextCardItem[];
}

export interface RelatedServicesData {
  title: string;
  titleHighlight: string;
  serviceIds: string[];
}

export interface ProcessData extends HeadingData {
  buttonText: string;
  buttonUrl: string;
  steps: IconCardItem[];
}

export interface PlanItem {
  id: string;
  name: string;
  audience: string;
  price: string;
  cadence: string;
  featured?: boolean;
  badge?: string;
  features: string[];
  buttonText: string;
  buttonUrl: string;
}

export interface PlansData extends HeadingData {
  note: string;
  items: PlanItem[];
}

export interface BeforeAfterData extends HeadingData {
  beforeImage: string;
  beforeImageAlt: string;
  afterImage: string;
  afterImageAlt: string;
  beforeLabel: string;
  afterLabel: string;
  handleLabel: string;
  checklist: {
    title: string;
    items: string[];
  };
  stats: StatItem[];
  buttonText: string;
  buttonUrl: string;
}

export interface CaseSummaryData extends HeadingData {
  items: IconCardItem[];
}

export interface CaseItem {
  id: string;
  category: string;
  categoryLabel: string;
  patientName: string;
  speciesBreed: string;
  title: string;
  duration: string;
  image: string;
  imageAlt: string;
  url: string;
}

export interface CasesData extends HeadingData {
  detailsText: string;
  buttonText?: string;
  buttonUrl?: string;
  filterLabel?: string;
  filters?: OptionItem[];
  pagination?: PaginationData;
  items: CaseItem[];
}

export interface CaseDetailData {
  image: string;
  imageAlt: string;
  patientName: string;
  speciesBreed: string;
  title: string;
  text: string;
  quote: string;
  plan: {
    title: string;
    steps: string[];
  };
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
}

export interface RelatedCasesData {
  title: string;
  titleHighlight: string;
  caseIds: string[];
}

export interface AdoptionPet {
  id: string;
  species: string;
  name: string;
  breed: string;
  age: string;
  weight: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface AdoptionData extends HeadingData {
  buttonText?: string;
  buttonUrl?: string;
  filterLabel?: string;
  filters?: OptionItem[];
  linkText: string;
  linkUrl: string;
  pagination?: PaginationData;
  items: AdoptionPet[];
}

export interface AdoptionIncludesData extends HeadingData {
  image: string;
  imageAlt: string;
  buttonText: string;
  buttonUrl: string;
  items: IconCardItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  text: string;
  stars: number;
  service: string;
}

export interface TestimonialsData extends HeadingData {
  starsLabel: string;
  buttonText?: string;
  buttonUrl?: string;
  items: TestimonialItem[];
}

export interface ArticleSignsData extends HeadingData {
  items: TextCardItem[];
  help: {
    title: string;
    text: string;
    buttonText: string;
    buttonUrl: string;
  };
}

export interface DosDontsData extends HeadingData {
  dos: {
    title: string;
    items: string[];
  };
  donts: {
    title: string;
    items: string[];
  };
}

export interface BlogItem {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  url: string;
}

export interface BlogsData extends HeadingData {
  readMoreText: string;
  buttonText: string;
  buttonUrl: string;
  items: BlogItem[];
}

export interface BlogGridData extends HeadingData {
  readMoreText: string;
  pagination: PaginationData;
  items: BlogItem[];
}

export interface BlogDetailData {
  category: string;
  author: {
    name: string;
    role: string;
  };
  date: string;
  readTime: string;
  title: string;
  image: string;
  imageAlt: string;
  sections: {
    id: string;
    title: string;
    paragraphs: string[];
  }[];
  summary: {
    title: string;
    items: string[];
    buttonText: string;
    buttonUrl: string;
  };
}

export interface RelatedBlogsData {
  title: string;
  titleHighlight: string;
  blogIds: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  specialty: string;
  bio: string;
  image: string;
  imagePosition?: string;
  imageAlt: string;
}

export interface TeamData extends HeadingData {
  items: TeamMember[];
}

export interface FacilityItem {
  id: string;
  zone: string;
  title: string;
  text: string;
  specs: string[];
  image: string;
  imageAlt: string;
}

export interface FacilitiesData extends HeadingData {
  items: FacilityItem[];
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface GalleryData extends HeadingData {
  filterLabel?: string;
  filters?: OptionItem[];
  openLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  buttonText?: string;
  buttonUrl?: string;
  pagination?: PaginationData;
  items: GalleryItem[];
}

export interface FaqData extends HeadingData {
  buttonText: string;
  buttonUrl: string;
  items: FaqItem[];
}

export interface FieldData {
  label: string;
  placeholder: string;
}

export interface BookingData extends HeadingData {
  fields: {
    ownerName: FieldData;
    phone: FieldData;
    petName: FieldData;
    service: FieldData;
    preferredDate: FieldData;
  };
  serviceOptions: string[];
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  resetText: string;
  guide: {
    title: string;
    image: string;
    items: IconCardItem[];
    note: string;
  };
}

export interface LocationMapData extends HeadingData {
  buttonText: string;
  buttonUrl: string;
  map: {
    title: string;
    url: string;
  };
}

export interface ContactData extends HeadingData {
  hours: {
    title: string;
    items: {
      id: string;
      day: string;
      time: string;
    }[];
  };
}

export interface EnquiryFormData {
  fields: {
    name: FieldData;
    email: FieldData;
    phone: FieldData;
    subject: FieldData;
    message: FieldData;
  };
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  resetText: string;
}

export interface WhyData extends HeadingData {
  image: string;
  imageAlt: string;
  items: IconCardItem[];
}

export interface ValuesData extends HeadingData {
  items: IconCardItem[];
}

export interface LegalItem {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
}

export interface LegalContentData {
  updated: string;
  items: LegalItem[];
}

export interface SitemapGroup {
  id: string;
  title: string;
  icon: string;
  links: LinkItem[];
}

export interface SitemapData extends HeadingData {
  groups: SitemapGroup[];
}

export interface CtaData extends HeadingData {
  image: string;
  imageAlt: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
}

export interface NewsletterData extends HeadingData {
  placeholder: string;
  buttonText: string;
  success: string;
}

export interface NotFoundData {
  code: string;
  label: string;
  title: string;
  titleHighlight: string;
  text: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  seo: SeoData;
}

export interface Variants<T> {
  variants?: Record<string, T | undefined>;
}

export interface CommonData {
  theme: ThemeData;
  metadata: SiteMetadataData;
  globalUI: GlobalUIData;
  company: CompanyData;
  Footer: FooterData;
  aboutBreadcrumb: BreadcrumbData;
  servicesBreadcrumb: BreadcrumbData;
  serviceDetailBreadcrumb: BreadcrumbData;
  adoptionBreadcrumb: BreadcrumbData;
  plansBreadcrumb: BreadcrumbData;
  casesBreadcrumb: BreadcrumbData;
  caseDetailBreadcrumb: BreadcrumbData;
  teamBreadcrumb: BreadcrumbData;
  facilitiesBreadcrumb: BreadcrumbData;
  howItWorksBreadcrumb: BreadcrumbData;
  galleryBreadcrumb: BreadcrumbData;
  reviewsBreadcrumb: BreadcrumbData;
  journalBreadcrumb: BreadcrumbData;
  journalDetailBreadcrumb: BreadcrumbData;
  faqBreadcrumb: BreadcrumbData;
  bookBreadcrumb: BreadcrumbData;
  contactBreadcrumb: BreadcrumbData;
  privacyBreadcrumb: BreadcrumbData;
  termsBreadcrumb: BreadcrumbData;
  sitemapBreadcrumb: BreadcrumbData;
}

export interface PetSections {
  Header?: Variants<HeaderData>;
  Hero?: Variants<HeroData>;
  AboutUs?: Variants<AboutUsData>;
  Services?: Variants<ServicesData>;
  ServiceOverview?: Variants<ServiceOverviewData>;
  ServiceSteps?: Variants<ServiceStepsData>;
  ServiceIncludes?: Variants<ServiceIncludesData>;
  RelatedServices?: Variants<RelatedServicesData>;
  Process?: Variants<ProcessData>;
  Plans?: Variants<PlansData>;
  BeforeAfter?: Variants<BeforeAfterData>;
  Cases?: Variants<CasesData>;
  CaseDetail?: Variants<CaseDetailData>;
  CaseSummary?: Variants<CaseSummaryData>;
  RelatedCases?: Variants<RelatedCasesData>;
  Adoption?: Variants<AdoptionData>;
  AdoptionIncludes?: Variants<AdoptionIncludesData>;
  Testimonials?: Variants<TestimonialsData>;
  Blogs?: Variants<BlogsData>;
  BlogGrid?: Variants<BlogGridData>;
  BlogDetail?: Variants<BlogDetailData>;
  ArticleSigns?: Variants<ArticleSignsData>;
  DosDonts?: Variants<DosDontsData>;
  RelatedBlogs?: Variants<RelatedBlogsData>;
  Stats?: Variants<StatsData>;
  Values?: Variants<ValuesData>;
  Why?: Variants<WhyData>;
  Team?: Variants<TeamData>;
  Facilities?: Variants<FacilitiesData>;
  Gallery?: Variants<GalleryData>;
  Faq?: Variants<FaqData>;
  Booking?: Variants<BookingData>;
  Contact?: Variants<ContactData>;
  EnquiryForm?: Variants<EnquiryFormData>;
  LocationMap?: Variants<LocationMapData>;
  Cta?: Variants<CtaData>;
  Newsletter?: Variants<NewsletterData>;
  LegalContent?: Variants<LegalContentData>;
  Sitemap?: Variants<SitemapData>;
  NotFound?: Variants<NotFoundData>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface NestpawTemplateData {
  common: CommonData;
  categories: {
    PetAnimalSanctuary: {
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
      sections: PetSections;
    };
  };
}

export type SectionTone = "main" | "tint";
