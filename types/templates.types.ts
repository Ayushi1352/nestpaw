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
  note?: string;
}

export interface IconCardItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  tag?: string;
}

export interface StepItem {
  id: string;
  step: string;
  icon: string;
  title: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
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
  topBar: {
    noticeText: string;
    hoursText: string;
    urgentIcon: string;
    urgentText: string;
    urgentUrl: string;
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
  poweredBy?: { label: string; text: string; url: string };
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  url?: string;
}

export interface BreadcrumbData {
  title: string;
  subtitle?: string;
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
  eyebrow: string;
  title: string;
  titleHighlight: string;
  text: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  statusTag: string;
  statusDetail: string;
}

export interface HeroData {
  slides: HeroSlide[];
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  trustItems: StatItem[];
  previousLabel: string;
  nextLabel: string;
  showLabel: string;
}

export interface AboutUsData extends HeadingData {
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  badgeValue: string;
  badgeLabel: string;
  pillars: IconCardItem[];
  points: string[];
  button: ButtonData;
  director: {
    name: string;
    role: string;
  };
}

export interface StatsData {
  label: string;
  items: StatItem[];
}

export interface PaginationData {
  label: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
}

export interface ServiceIncludesData extends HeadingData {
  items: IconCardItem[];
  durationLabel: string;
  priceLabel: string;
  button: ButtonData;
}

export interface ServiceItem {
  id: string;
  icon: string;
  category: string;
  categoryLabel: string;
  title: string;
  summary: string;
  duration: string;
  priceRange: string;
  image: string;
  imageAlt: string;
  url: string;
  highlights: string[];
  overview: string[];
  protocol: StepItem[];
  faqs: FaqItem[];
  includes?: ServiceIncludesData;
}

export interface ServicesData extends HeadingData {
  detailsText: string;
  viewAllText: string;
  viewAllUrl: string;
  allLabel: string;
  filterLabel: string;
  filters: OptionItem[];
  pagination: PaginationData;
  items: ServiceItem[];
}

export interface ProcessData extends HeadingData {
  steps: StepItem[];
  button?: ButtonData;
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
  button: ButtonData;
}

export interface PlansData extends HeadingData {
  items: PlanItem[];
  note: string;
}

export interface BeforeAfterData extends HeadingData {
  beforeImage: string;
  beforeImageAlt: string;
  afterImage: string;
  afterImageAlt: string;
  beforeLabel: string;
  afterLabel: string;
  handleLabel: string;
  checklistTitle: string;
  checklist: string[];
  stats: StatItem[];
  button: ButtonData;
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
  summary: string;
  outcome: string;
  duration: string;
  image: string;
  imageAlt: string;
  url: string;
  challenge: string;
  carePlan: string[];
  resultNote: string;
  caseSummary?: CaseSummaryData;
  faq?: FaqData;
}

export interface CasesData extends HeadingData {
  detailsText: string;
  viewAllText: string;
  viewAllUrl: string;
  allLabel: string;
  filterLabel: string;
  filters: OptionItem[];
  pagination: PaginationData;
  items: CaseItem[];
}

export interface AdoptionPet {
  id: string;
  species: string;
  speciesLabel: string;
  name: string;
  breed: string;
  age: string;
  weight: string;
  temperament: string;
  image: string;
  imageAlt: string;
  bio: string;
}

export interface AdoptionData extends HeadingData {
  allLabel: string;
  filterLabel: string;
  filters: OptionItem[];
  adoptButtonText: string;
  adoptButtonUrl: string;
  viewAllText: string;
  viewAllUrl: string;
  pagination: PaginationData;
  items: AdoptionPet[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  petInfo: string;
  service: string;
  rating: number;
}

export interface TestimonialsData extends HeadingData {
  items: TestimonialItem[];
  viewAllButton?: ButtonData;
}

export interface ArticleSignsData extends HeadingData {
  items: { id: string; title: string; text: string }[];
  cta: { title: string; text: string; button: ButtonData };
}

export interface DosDontsData extends HeadingData {
  doTitle: string;
  dos: string[];
  dontTitle: string;
  donts: string[];
}

export interface BlogArticle {
  id: string;
  category: string;
  categoryLabel: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  url: string;
  sections: { heading: string; paragraphs: string[] }[];
  takeaways: string[];
  signs?: ArticleSignsData;
  dosDonts?: DosDontsData;
}

export interface BlogsData extends HeadingData {
  readMoreText: string;
  viewAllText: string;
  viewAllUrl: string;
  allLabel: string;
  filterLabel: string;
  filters: OptionItem[];
  pagination: PaginationData;
  items: BlogArticle[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  specialty: string;
  bio: string;
  /** Leave empty to show the initials instead */
  image: string;
  /** CSS object-position that keeps the face in frame */
  imagePosition?: string;
  imageAlt: string;
}

export interface TeamData extends HeadingData {
  items: TeamMember[];
}

export interface FacilityItem {
  id: string;
  title: string;
  zone: string;
  description: string;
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
  viewAllText: string;
  viewAllUrl: string;
  allLabel: string;
  filterLabel: string;
  filters: OptionItem[];
  openLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  pagination: PaginationData;
  items: GalleryItem[];
}

export interface FaqData extends HeadingData {
  items: FaqItem[];
  button?: ButtonData;
}

export interface CareerOpening {
  id: string;
  department: string;
  title: string;
  type: string;
  location: string;
  summary: string;
  applyUrl: string;
}

export interface CareersData extends HeadingData {
  perks: IconCardItem[];
  openings: CareerOpening[];
  applyText: string;
}

export interface ServiceAreaZone {
  id: string;
  zoneName: string;
  responseTime: string;
  neighborhoods: string[];
  mobileVetAvailable: boolean;
}

export interface ServiceAreasData extends HeadingData {
  zones: ServiceAreaZone[];
  shuttleNote: string;
  button: ButtonData;
}

export interface FormField {
  label: string;
  placeholder: string;
}

export interface BookingData extends HeadingData {
  serviceOptions: string[];
  fields: {
    ownerName: FormField;
    phone: FormField;
    petName: FormField;
    service: FormField;
    preferredDate: FormField;
  };
  submitLabel: string;
  sendingLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
  sideTitle: string;
  sideItems: IconCardItem[];
  sideNote: string;
}

export interface LocationMapData extends HeadingData {
  address: string;
  mapTitle: string;
  directionsText: string;
}

export interface ContactData extends HeadingData {
  fields: {
    name: FormField;
    email: FormField;
    phone: FormField;
    subject: FormField;
    message: FormField;
  };
  submitLabel: string;
  sendingLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
  hoursTitle: string;
  hoursList: { day: string; time: string }[];
}

export interface WhyData extends HeadingData {
  image: string;
  imageAlt: string;
  items: IconCardItem[];
}

export interface ValuesData extends HeadingData {
  items: IconCardItem[];
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  text: string;
}

export interface TimelineData extends HeadingData {
  items: TimelineItem[];
}

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
}

export interface LegalData {
  updated: string;
  items: LegalSection[];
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
  buttonLabel: string;
  successMessage: string;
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

export interface LindenSections {
  Header: HeaderData;
  Hero: HeroData;
  Stats: StatsData;
  AboutUs: AboutUsData;
  Services: ServicesData;
  Process: ProcessData;
  Plans: PlansData;
  BeforeAfter: BeforeAfterData;
  Cases: CasesData;
  Adoption: AdoptionData;
  AdoptionIncludes: WhyData;
  Testimonials: TestimonialsData;
  Blogs: BlogsData;
  Team: TeamData;
  Facilities: FacilitiesData;
  Gallery: GalleryData;
  Faq: FaqData;
  Careers: CareersData;
  ServiceAreas: ServiceAreasData;
  Booking: BookingData;
  Contact: ContactData;
  LocationMap: LocationMapData;
  Why: WhyData;
  Values: ValuesData;
  Timeline: TimelineData;
  Cta: CtaData;
  Newsletter: NewsletterData;
  PrivacyPolicy: LegalData;
  Terms: LegalData;
  Sitemap: SitemapData;
  NotFound: NotFoundData;
}

export interface CommonData {
  theme: ThemeData;
  metadata: SiteMetadataData;
  globalUI: GlobalUIData;
  company: CompanyData;
  breadcrumbs: Record<string, BreadcrumbData>;
  Footer: FooterData;
}

export interface LindenTemplateData {
  common: CommonData;
  categories: {
    PetAnimalSanctuary: {
      sections: LindenSections;
    };
  };
}
