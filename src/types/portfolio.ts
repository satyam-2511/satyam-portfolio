export interface PaletteTheme {
  bg: string;
  ink: string;
  wordColor: string;
  tagBg: string;
  tagInk: string;
  ringColor: string;
  accentColor: string;
}

export interface ImageAsset {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  blurDataUrl?: string;
}

export interface SeoMetadata {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  ogImage?: ImageAsset;
  noIndex?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  hoverThumb?: ImageAsset;
}

export interface SocialLink {
  platform: "linkedin" | "dribbble" | "behance" | "github" | "instagram" | "x" | "email";
  label: string;
  url: string;
}

export interface SiteSettings {
  brandName: string;
  cornerTagline: string;
  roleTitle: string;
  location: string;
  email: string;
  phone?: string;
  availabilityText: string;
  copyrightText: string;
  enablePreloader: boolean;
  enableCustomCursor: boolean;
  defaultSeo: SeoMetadata;
}

export interface NavigationData {
  pullTabOpenLabel: string;
  pullTabCloseLabel: string;
  soundLabel: string;
  menuItems: NavItem[];
  footerLinks: NavItem[];
  footerHeadlineLines: [string, string];
  socialLinks: SocialLink[];
}

export interface ProjectCategory {
  _id: string;
  title: string;
  slug: string;
  description: string;
  displayOrder: number;
  theme: PaletteTheme;
}

export interface StorySplitBlock {
  _type: "storySplitBlock";
  _key: string;
  eyebrow: string;
  headline: string;
  underlinedPhrase?: string;
  tapeWord?: string;
  noteText: string;
  sidePhoto: ImageAsset;
  bodyParagraphs: string[];
}

export interface ScreensFanCard {
  title: string;
  subtitle: string;
  chipLabel: string;
  image: ImageAsset;
  tags: string[];
}

export interface ScreensFanBlock {
  _type: "screensFanBlock";
  _key: string;
  sectionTitle: string;
  hintText: string;
  cards: ScreensFanCard[];
}

export interface InsightStackItem {
  title: string;
  description: string;
  iconKey: "compass" | "layers" | "sparkles" | "check" | "heart" | "zap";
}

export interface InsightStackBlock {
  _type: "insightStackBlock";
  _key: string;
  leftWord: string;
  rightWord: string;
  items: InsightStackItem[];
}

export interface GalleryReelBlock {
  _type: "galleryReelBlock";
  _key: string;
  variant?: "light" | "dark";
  hideHeader?: boolean;
  claimLines: string[];
  badgeTitle: string;
  badgeSubtitle: string;
  noteText: string;
  images: ImageAsset[];
}

export interface EditorialChapterListItem {
  lead?: string;
  body: string;
}

export interface EditorialChapter {
  code: string;
  title: string;
  paragraphs?: string[];
  listTitle?: string;
  ordered?: boolean;
  items?: EditorialChapterListItem[];
}

export interface EditorialTextBlock {
  _type: "editorialTextBlock";
  _key: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  calloutQuote?: string;
  listTitle?: string;
  ordered?: boolean;
  items?: EditorialChapterListItem[];
  variant?: "paper" | "forest" | "blueprint" | "moment";
  chapters?: EditorialChapter[];
}

export interface ImpactMetricItem {
  prefix?: string;
  value: number;
  suffix?: string;
  description: string;
}

export interface ImpactMetricsBlock {
  _type: "impactMetricsBlock";
  _key: string;
  eyebrow?: string;
  categoryLabel: string;
  heading: string;
  supportingLabel: string;
  disclaimer: string;
  metrics: ImpactMetricItem[];
}

export interface BrandSwatch {
  name: string;
  hex: string;
  role: string;
  inkColor: string;
}

export interface BrandTypeSpecimen {
  role: string;
  fontName: string;
  sample: string;
  description: string;
}

export interface BrandIdentitySystemBlock {
  _type: "brandIdentitySystemBlock";
  _key: string;
  eyebrow: string;
  heading: string;
  intro: string;
  paletteHeading: string;
  paletteDescription: string;
  swatches: BrandSwatch[];
  paletteBoardImage: ImageAsset;
  typographyHeading: string;
  typographyDescription: string;
  typeSpecimens: BrandTypeSpecimen[];
  typographyBoardImage: ImageAsset;
  logoMascotHeading: string;
  logoMascotBody: string;
  graphicLanguageHeading: string;
  graphicLanguageBody: string;
  graphicElements: string[];
}

export interface BrandChapterItem {
  code: string;
  title: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
  image?: ImageAsset;
  callout?: string;
}

export interface BrandShowcaseChapterBlock {
  _type: "brandShowcaseChapterBlock";
  _key: string;
  eyebrow: string;
  heading: string;
  intro: string;
  variant?: "light" | "dark";
  chapters: BrandChapterItem[];
  closingBanner?: {
    eyebrow: string;
    headline: string;
    summary: string;
    statement: string;
    heroImage: ImageAsset;
  };
}

export type CaseStudyBlock =
  | StorySplitBlock
  | ScreensFanBlock
  | InsightStackBlock
  | GalleryReelBlock
  | EditorialTextBlock
  | ImpactMetricsBlock
  | BrandIdentitySystemBlock
  | BrandShowcaseChapterBlock;

export interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  descriptorWord: string;
  discLabel: string;
  discSubLabel: string;
  category: ProjectCategory;
  year: string;
  role: string;
  duration: string;
  clientOrContext: string;
  description: string;
  tags: string[];
  livePreviewUrl?: string;
  thumbnail: ImageAsset;
  coverImage: ImageAsset;
  showcaseImages: [ImageAsset, ImageAsset];
  imageGallery: ImageAsset[];
  caseStudyBlocks: CaseStudyBlock[];
  featured: boolean;
  displayOrder: number;
  status: "published" | "draft";
  paletteOverride?: Partial<PaletteTheme>;
  seo?: SeoMetadata;
}

export interface CreativeDiscipline {
  id: string;
  number: string;
  title: string;
  shortStickLabel: string;
  stickSubLabel: string;
  topHeadline: string;
  bottomHeadline: string;
  metaLabel: string;
  summary: string;
  capabilities: string[];
  floatingTags: string[];
  theme: PaletteTheme;
  visuals: [ImageAsset, ImageAsset];
  exploreHref: string;
}

export interface ProcessStage {
  stepNumber: string;
  title: string;
  noteText: string;
  summary: string;
  cardImage: ImageAsset;
  secondaryImage: ImageAsset;
  stickerLabel: string;
  tapeVariant: "masking" | "black" | "kraft" | "clear";
}

export interface HomepageData {
  heroKickerLeft: string;
  heroKickerRight: string;
  heroDisplayLines: [string, string];
  stickyNoteTitle: string;
  stickyNoteItems: string[];
  heroArtworkCaption: string;
  heroArtworkImage: ImageAsset;
  philosophyHeadline: string;
  philosophySubNote: string;
  waveTickerText: string;
  selectedWorkChip: string;
  selectedWorkPrompt: string;
  explorerTitle: string;
  explorerCueText: string;
  processChip: string;
  processIntroHeadline: string[];
  processStages: ProcessStage[];
  aboutTeaserHeadline: string;
  aboutTeaserCopy: string;
  aboutTeaserCtaLabel: string;
  aboutTeaserImage: ImageAsset;
  contactCtaChip: string;
  contactCtaHeadlineLines: [string, string];
  contactCtaSubCopy: string;
  contactCtaButtonLabel: string;
}

export interface ConveyorCard {
  index?: string;
  headline?: string;
  caption?: string;
  image?: ImageAsset;
  size: "sm" | "med" | "xl" | "xxl";
}

export interface ValuePillar {
  number: string;
  title: string;
  description: string;
  bgHex: string;
  innerBgHex: string;
  inkHex: string;
  iconKey: "research" | "clarity" | "craft" | "human";
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface AboutPageData {
  heroDisplayLines: [string, string];
  heroSubLine: string;
  heroHandNote: string;
  portraitImage: ImageAsset;
  deskCollageImage: ImageAsset;
  sketchImage: ImageAsset;
  conveyorRowTop: ConveyorCard[];
  conveyorRowBottom: ConveyorCard[];
  reasonKicker: string;
  reasonHeadlineLines: string[];
  reimagineStatement: string;
  valueBandText: string;
  valuePillars: ValuePillar[];
  bioHeadline: string;
  bioParagraphs: string[];
  skillGroups: SkillGroup[];
  experience: ExperienceItem[];
  ctaKicker: string;
  ctaHeadlineLines: string[];
  ctaButtonLabel: string;
  seo?: SeoMetadata;
}
