import {
  AboutPageData,
  CreativeDiscipline,
  HomepageData,
  NavigationData,
  ProjectCategory,
  ProjectItem,
  SiteSettings,
} from "@/types/portfolio";

export const siteSettings: SiteSettings = {
  brandName: "SATYAM",
  cornerTagline: "PRODUCT DESIGNER\nUI/UX ARCHITECT",
  roleTitle: "Product Designer & UI/UX Designer",
  location: "Bengaluru, India — Available Worldwide",
  email: "satyam.flowcrux@gmail.com",
  phone: "+91 9304064540",
  availabilityText: "Open for Product Design Roles & Select Collaborations",
  copyrightText: "Copyright © 2026 Satyam Sharma. Designed & built with Next.js + GSAP.",
  enablePreloader: true,
  enableCustomCursor: true,
  defaultSeo: {
    metaTitle: "Satyam Sharma Portfolio",
    metaDescription:
      "Portfolio of Satyam, a product and UI/UX designer focused on understanding people, solving meaningful problems, and building thoughtful digital experiences.",
  },
};

export const navigationData: NavigationData = {
  pullTabOpenLabel: "PULL ME",
  pullTabCloseLabel: "CLOSE",
  soundLabel: "Sound",
  menuItems: [
    {
      label: "HOME",
      href: "/",
      hoverThumb: {
        url: "/images/hero-sketches.jpg",
        alt: "Hand-painted UI wireframe sketches and gouache studies",
      },
    },
    {
      label: "PROCESS",
      href: "/#process",
      hoverThumb: {
        url: "/images/process-research.jpg",
        alt: "UX research sticky notes and user journey flow",
      },
    },
    {
      label: "WORK",
      href: "/#work-explorer",
      hoverThumb: {
        url: "/images/pawpal-ui-showcase.jpg",
        alt: "PawPal pet care companion app screens showcase",
        width: 1024,
        height: 576,
      },
    },
    {
      label: "ABOUT",
      href: "/#about",
      hoverThumb: {
        url: "/images/about-character.jpg",
        alt: "Portrait of Satyam, Product Designer",
      },
    },
    {
      label: "CONTACT",
      href: "/#contact",
      hoverThumb: {
        url: "/images/studio-desk.jpg",
        alt: "Satyam product design studio flat-lay",
      },
    },
  ],
  footerLinks: [
    { label: "PROCESS", href: "/#process" },
    { label: "WORK", href: "/#work-explorer" },
    { label: "ABOUT", href: "/#about" },
    { label: "CONTACT", href: "/#contact" },
  ],
  footerHeadlineLines: ["DESIGN", "THAT STICKS"],
  socialLinks: [
    {
      platform: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/satyam2511/",
    },
    {
      platform: "dribbble",
      label: "Dribbble",
      url: "https://dribbble.com/satyam2511",
    },
    {
      platform: "github",
      label: "GitHub",
      url: "https://github.com/satyam-2511",
    },
  ],
};

export const categories: ProjectCategory[] = [
  {
    _id: "cat-mobile",
    title: "Mobile Products",
    slug: "mobile-products",
    description: "End-to-end iOS and Android companion apps shaped around daily human habits.",
    displayOrder: 1,
    theme: {
      bg: "#D47A42",
      ink: "#F5F4EB",
      wordColor: "#F5F4EB",
      tagBg: "#B7D77A",
      tagInk: "#173B2A",
      ringColor: "#F0D9C8",
      accentColor: "#B7D77A",
    },
  },
  {
    _id: "cat-web",
    title: "Web & Brand Experiences",
    slug: "web-experiences",
    description: "Expressive commerce, editorial stories, and joyful interactive web products.",
    displayOrder: 2,
    theme: {
      bg: "#5A8CA8",
      ink: "#F5F4EB",
      wordColor: "#F5F4EB",
      tagBg: "#E9EBDD",
      tagInk: "#173B2A",
      ringColor: "#D6E3EA",
      accentColor: "#B7D77A",
    },
  },
  {
    _id: "cat-real-estate",
    title: "Real Estate & Property",
    slug: "real-estate",
    description: "Refined digital platforms for discovering luxury residences, exploring properties, and booking private viewings.",
    displayOrder: 3,
    theme: {
      bg: "#2C3A6E",
      ink: "#D9DFEB",
      wordColor: "#F5F4EB",
      tagBg: "#B7D77A",
      tagInk: "#173B2A",
      ringColor: "#DCE0ED",
      accentColor: "#B7D77A",
    },
  },
  {
    _id: "cat-brand",
    title: "Brand Identity & Art Direction",
    slug: "brand-identity",
    description: "Bold conceptual brand identities, packaging systems, illustrated mascots, and art-directed campaigns.",
    displayOrder: 4,
    theme: {
      bg: "#58790C",
      ink: "#F5F4EB",
      wordColor: "#F5F4EB",
      tagBg: "#B7D77A",
      tagInk: "#173B2A",
      ringColor: "#ECEFD9",
      accentColor: "#B7D77A",
    },
  },
];

export const projects: ProjectItem[] = [
  {
    _id: "proj-pawpal",
    title: "PawPal",
    slug: "pawpal",
    descriptorWord: "COMPANION",
    discLabel: "PAWPAL",
    discSubLabel: "PET CARE",
    category: categories[0],
    year: "2026",
    role: "Lead Product Designer",
    duration: "10 Weeks",
    clientOrContext: "Pet Care Companion App",
    description:
      "A calm daily pet care companion helping busy pet parents coordinate feeding, walks, and vet reminders without cluttered checklists.",
    tags: ["USER RESEARCH", "MOBILE UI", "PROTOTYPING"],
    livePreviewUrl: "https://pawpal-neon.vercel.app/",
    thumbnail: {
      url: "/images/pawpal-hero.png",
      alt: "PawPal — A Smarter Way to Care for Your Pets mobile app suite",
      width: 1672,
      height: 941,
    },
    coverImage: {
      url: "/images/pawpal-hero.png",
      alt: "PawPal — A Smarter Way to Care for Your Pets mobile app suite",
    },
    showcaseImages: [
      {
        url: "/images/pawpal-hero.png",
        alt: "PawPal pet care mobile UI screens including Health Records, Activity Tracking, and Daily Care",
      },
      {
        url: "/images/pawpal-home.png",
        alt: "PawPal Milo home dashboard with vitals, health, and quick care log",
      },
    ],
    imageGallery: [
      {
        url: "/images/pawpal-hero.png",
        alt: "PawPal full iOS UI suite across pet profiles, activity logs, and settings",
      },
      {
        url: "/images/pawpal-home.png",
        alt: "PawPal Milo home dashboard with vitals and quick care log",
      },
      {
        url: "/images/pawpal-activity.png",
        alt: "PawPal Milo's Activity Hub and Health & Care Status screens",
      },
      {
        url: "/images/pawpal-walk.png",
        alt: "PawPal Live Walk GPS tracking and My Pets furry family screens",
      },
      {
        url: "/images/pawpal-account.png",
        alt: "PawPal Account & Profile and Settings & Privacy screens",
      },
    ],
    caseStudyBlocks: [
      {
        _type: "storySplitBlock",
        _key: "pawpal-story",
        eyebrow: "THE CHALLENGE",
        headline: "CARING FOR A PET IS SHARED WORK, NOT ONE PERSON'S MEMORY.",
        underlinedPhrase: "SHARED WORK",
        tapeWord: "NOT",
        noteText: "interviews showed sticky notes on fridges beat apps.",
        sidePhoto: {
          url: "/images/pawpal-home.png",
          alt: "PawPal Milo home dashboard showing vitals, vaccines, and quick care log",
        },
        bodyParagraphs: [
          "Most pet care apps behave like rigid spreadsheets built for a single owner. In real households, feeding schedules, evening walks, and medication doses shift constantly between partners, roommates, and sitters.",
          "PawPal started with contextual interviews across multi-person households. Instead of adding more forms, we modeled the pet care companion home screen around one shared daily timeline—fast to glance at, effortless to hand off, and forgiving when plans change.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "pawpal-01",
        variant: "paper",
        eyebrow: "01",
        heading: "The problem isn't caring. It's keeping track.",
        paragraphs: [
          "A pet owner’s day rarely follows one neat schedule. Feeding happens in the morning, walks happen around work, grooming comes around every few weeks, and health appointments sit somewhere on a calendar.",
          "When these details live in different places — or only in someone’s memory — it’s easy to lose track.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "pawpal-03",
        variant: "forest",
        eyebrow: "03",
        heading: "The product idea",
        paragraphs: ["I wanted PawPal to answer three questions quickly:"],
        ordered: false,
        items: [
          {
            lead: "What needs to happen today?",
            body: "A simple daily overview.",
          },
          {
            lead: "What should I remember?",
            body: "Recurring routines and reminders.",
          },
          {
            lead: "Where can I find the important details?",
            body: "A dedicated pet health profile.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "pawpal-04",
        variant: "blueprint",
        eyebrow: "04",
        heading: "From idea to interface",
        paragraphs: [
          "The interface direction follows the same principle: clarity first, personality through the details.",
          "I would use strong type hierarchy, generous white space, simple iconography and a restrained accent palette. Lime helps highlight actions and important states; blue provides a second layer of visual distinction. The overall experience should feel modern and friendly without becoming childish.",
        ],
        listTitle: "The key screens",
        ordered: true,
        items: [
          {
            lead: "Home —",
            body: "What’s happening today and what’s coming up.",
          },
          {
            lead: "Routine setup —",
            body: "Create a feeding, walking or grooming schedule.",
          },
          {
            lead: "Reminders —",
            body: "Understand the next task and when it is due.",
          },
          {
            lead: "Pet profile —",
            body: "Keep essential health and vaccination information together.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "pawpal-05",
        variant: "moment",
        eyebrow: "05",
        heading: "The experience in one moment",
        paragraphs: [
          "It’s a busy morning. The owner opens PawPal, sees the next care task and checks what’s coming up later. No searching through old notes. No trying to remember which reminder was set where.",
          "That small moment is the experience I wanted to design for: less mental clutter, more confidence in the everyday routine.",
        ],
      },
      {
        _type: "galleryReelBlock",
        _key: "pawpal-reel",
        claimLines: ["BUILT FOR REAL", "KITCHENS & WALKS."],
        badgeTitle: "PAWPAL",
        badgeSubtitle: "PET CARE COMPANION",
        noteText: "tested during actual morning dog walks.",
        images: [
          {
            url: "/images/pawpal-hero.png",
            alt: "PawPal — A Smarter Way to Care for Your Pets mobile showcase",
            width: 1672,
            height: 941,
          },
          {
            url: "/images/pawpal-home.png",
            alt: "PawPal Milo home dashboard with vitals and quick care log",
            width: 1448,
            height: 1086,
          },
          {
            url: "/images/pawpal-activity.png",
            alt: "PawPal Milo's Activity Hub and Health & Care Status screens",
            width: 1448,
            height: 1086,
          },
          {
            url: "/images/pawpal-walk.png",
            alt: "PawPal Live Walk GPS tracking and My Pets furry family screens",
            width: 1230,
            height: 1278,
          },
          {
            url: "/images/pawpal-account.png",
            alt: "PawPal Account & Profile and Settings & Privacy screens",
            width: 1448,
            height: 1086,
          },
        ],
      },
      {
        _type: "impactMetricsBlock",
        _key: "pawpal-impact",
        eyebrow: "PROJECT IMPACT & METRICS",
        categoryLabel: "Pet Care Management Application",
        heading: "PROJECTED IMPACT & DESIGN TARGETS",
        supportingLabel:
          "Simplifying everyday pet care through a more organised digital experience.",
        disclaimer:
          "Illustrative design targets & projected UX objectives — not measured production outcomes.",
        metrics: [
          {
            value: 40,
            suffix: "%",
            description: "Less time spent managing pet records.",
          },
          {
            value: 60,
            suffix: "%",
            description: "Faster appointment scheduling.",
          },
          {
            value: 90,
            suffix: "%",
            description: "Core task completion rate.",
          },
        ],
      },
    ],
    featured: true,
    displayOrder: 1,
    status: "published",
  },
  {
    _id: "proj-scoopclub",
    title: "Scoop Club",
    slug: "scoop-club",
    descriptorWord: "CLUBHOUSE",
    discLabel: "SCOOP CLUB",
    discSubLabel: "WEB & BRAND",
    category: categories[1],
    year: "2026",
    role: "Product & Interaction Designer",
    duration: "8 Weeks",
    clientOrContext: "Website UX/UI redesign concept · scoopclub.app",
    description:
      "Scoop Club describes a loyalty programme for independent ice-cream shops where customers photograph their scoops and every scoop brings customers closer to a treat.",
    tags: ["FOOD & LOYALTY", "WEB UX/UI", "CUSTOMER ENGAGEMENT"],
    livePreviewUrl: "https://scoop-club.vercel.app/",
    thumbnail: {
      url: "/images/scoopclub-thumbnail.png",
      alt: "Scoop Club web experience laptop mockup with branded ice cream pints",
      width: 1536,
      height: 1024,
    },
    coverImage: {
      url: "/images/scoopclub-thumbnail.png",
      alt: "Scoop Club hero showcase — Life is Better With a Scoop",
    },
    showcaseImages: [
      {
        url: "/images/scoopclub-thumbnail.png",
        alt: "Scoop Club web mockup with artisanal ice cream pints",
      },
      {
        url: "/images/scoopclub-brand.png",
        alt: "Scoop Club dessert brand web directory and visual identity",
      },
    ],
    imageGallery: [
      {
        url: "/images/scoopclub-thumbnail.png",
        alt: "Scoop Club hero showcase — Life is Better With a Scoop",
      },
      {
        url: "/images/scoopclub-brand.png",
        alt: "Scoop Club desktop parlors and flavour system",
      },
      {
        url: "/images/scoopclub-1.png",
        alt: "Scoop Club drop list club and customer reviews view",
      },
      {
        url: "/images/scoopclub-2.png",
        alt: "Scoop Club responsive desktop and mobile parlors flow",
      },
      {
        url: "/images/scoopclub-3.png",
        alt: "Scoop Club parlor rituals and tablet freezer box view",
      },
      {
        url: "/images/scoopclub-4.png",
        alt: "Scoop Club ingredients story and signature flavours mobile view",
      },
    ],
    caseStudyBlocks: [
      {
        _type: "storySplitBlock",
        _key: "scoop-context",
        eyebrow: "01 — SCOOPCLUB · CONTEXT",
        headline: "EVERY SCOOP BRINGS CUSTOMERS CLOSER TO A TREAT.",
        underlinedPhrase: "CLOSER TO A TREAT",
        tapeWord: "CLUB",
        noteText: "website reviewed: scoopclub.app · food, loyalty, engagement.",
        sidePhoto: {
          url: "/images/scoopclub-brand.png",
          alt: "Scoop Club brand identity monitor mockup and ice cream pint",
        },
        bodyParagraphs: [
          "Project type: Website UX/UI redesign concept · Category: Food, loyalty, customer engagement · Website reviewed: scoopclub.app.",
          "Product context: Scoop Club describes a loyalty programme for independent ice-cream shops. Customers photograph their scoops; AI counts them towards a reward, while shops use a scan when a reward is redeemed. The business-facing page highlights reduced counter work, customer insights, and a pilot programme.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-01",
        variant: "paper",
        eyebrow: "01",
        heading: "The problem",
        paragraphs: [
          "A loyalty product has two audiences to convince: customers who want to understand and use the reward experience, and shop owners who need to trust that the programme is simple to operate.",
          "The website therefore has to explain the value quickly, make the mechanics easy to understand, and give each audience a clear next step. When the story is split across product details, operational benefits, and pilot information, visitors may have to work to connect the features to the value.",
        ],
        calloutQuote:
          "Design hypothesis: The website could communicate the product more effectively by leading with one simple explanation of how the loyalty loop works, then tailoring the supporting information to customers and shop owners.",
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-02",
        variant: "moment",
        eyebrow: "02",
        heading: "My idea",
        paragraphs: [
          "Reframe the website around a simple promise: every scoop brings customers closer to a treat.",
          "I would build a playful but structured experience that explains the product visually before asking visitors to sign up or enquire. The design should feel cheerful and memorable without sacrificing clarity or credibility.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-03-ia",
        variant: "blueprint",
        eyebrow: "03",
        heading: "UX strategy and proposed solution",
        paragraphs: [
          "Key experience ideas translated into a structured page flow for visitors and independent shops:",
        ],
        listTitle: "Information architecture",
        ordered: true,
        items: [
          {
            lead: "Hero —",
            body: "the promise, a short explanation, and the main CTA.",
          },
          {
            lead: "How it works —",
            body: "a visual, step-by-step product walkthrough.",
          },
          {
            lead: "For customers —",
            body: "earning progress, tracking rewards, and redemption.",
          },
          {
            lead: "For shops —",
            body: "operational simplicity, insights, and programme benefits.",
          },
          {
            lead: "Join the programme —",
            body: "pilot details, FAQs, and a final conversion action.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-03-direction",
        variant: "paper",
        eyebrow: "03B",
        heading: "Interaction and content direction",
        paragraphs: [],
        ordered: false,
        items: [
          {
            body: "Use small motion cues to demonstrate a scoop being counted and a reward being unlocked.",
          },
          {
            body: "Keep the main navigation short and label audience routes clearly.",
          },
          {
            body: "Use friendly, direct copy and avoid technical AI language unless it helps explain trust or functionality.",
          },
          {
            body: "Reinforce important actions with consistent buttons and repeat the primary CTA at natural decision points.",
          },
          {
            body: "Make the mobile layout a first-class experience, especially for visitors arriving from social channels.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-04",
        variant: "forest",
        eyebrow: "04",
        heading: "Why these decisions",
        paragraphs: [
          "The redesign prioritises comprehension before persuasion. Visitors should understand what ScoopClub does, how a scoop becomes a reward, and whether the product is relevant to them before being asked to take action.",
          "Separating customer and merchant journeys reduces competing messages. The visual explainer makes an unfamiliar loyalty mechanic concrete, while the merchant section can focus on workflow and business value without interrupting the customer story.",
        ],
        listTitle: "Success measures to validate after launch",
        items: [
          {
            body: "Visitor understanding of the three-step loyalty flow.",
          },
          {
            body: "Click-through rate on customer and shop-owner pathways.",
          },
          {
            body: "Pilot/application conversion rate.",
          },
          {
            body: "Mobile engagement with the explainer and FAQ sections.",
          },
        ],
        calloutQuote:
          "These are proposed measurement criteria, not achieved results.",
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-05",
        variant: "paper",
        eyebrow: "05",
        heading: "Reflection and next steps",
        paragraphs: [
          "The main design challenge is balancing playful brand expression with the clarity required to explain a product that uses photo verification and AI. I would validate the information hierarchy with short interviews or prototype tests across both audience groups, then refine the messaging and calls to action based on observed comprehension.",
        ],
      },
      {
        _type: "galleryReelBlock",
        _key: "scoop-reel",
        claimLines: ["PLAYFUL COMMERCE", "CLEAR LOYALTY."],
        badgeTitle: "SCOOP CLUB",
        badgeSubtitle: "WEB EXPERIENCE",
        noteText: "all six screens from desktop down to social mobile arrivals.",
        images: [
          {
            url: "/images/scoopclub-thumbnail.png",
            alt: "Scoop Club desktop hero with ice cream pints",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/scoopclub-brand.png",
            alt: "Scoop Club monitor brand directory mockup",
            width: 1672,
            height: 941,
          },
          {
            url: "/images/scoopclub-1.png",
            alt: "Scoop Club drop club and FAQ mockup",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/scoopclub-2.png",
            alt: "Scoop Club desktop and mobile view mockup",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/scoopclub-3.png",
            alt: "Scoop Club desktop and tablet freezer pints mockup",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/scoopclub-4.png",
            alt: "Scoop Club storytelling and signature flavours mobile view",
            width: 1536,
            height: 1024,
          },
        ],
      },
      {
        _type: "impactMetricsBlock",
        _key: "scoop-impact",
        eyebrow: "PROJECT IMPACT & METRICS",
        categoryLabel: "Brand Identity & Digital Experience",
        heading: "PROJECTED IMPACT & DESIGN TARGETS",
        supportingLabel:
          "Creating a cohesive digital identity through consistent visual communication.",
        disclaimer:
          "Illustrative design targets & projected UX objectives — not measured production outcomes.",
        metrics: [
          {
            value: 95,
            suffix: "%",
            description: "Brand consistency across digital touchpoints.",
          },
          {
            value: 85,
            suffix: "%",
            description: "Brand message comprehension.",
          },
          {
            value: 25,
            suffix: "%",
            description: "Improved engagement with key website sections.",
          },
        ],
      },
    ],
    featured: true,
    displayOrder: 2,
    status: "published",
  },
  {
    _id: "proj-kaden",
    title: "Kaden Residences",
    slug: "kaden-residences",
    descriptorWord: "REAL ESTATE",
    discLabel: "KADEN",
    discSubLabel: "REAL ESTATE",
    category: categories[2],
    year: "2025",
    role: "Senior UI/UX Designer",
    duration: "12 Weeks",
    clientOrContext: "Real estate website UX/UI redesign concept · Kaden Boriss Real Estate",
    description:
      "Designing a refined digital experience for discovering premium residences, exploring properties, and making confident real-estate decisions.",
    tags: ["PROPERTY DISCOVERY", "LEAD GENERATION", "REAL ESTATE UX"],
    livePreviewUrl: "https://kaden-residences.vercel.app/",
    thumbnail: {
      url: "/images/project-kaden.jpg",
      alt: "Kaden Residences website tablet mockup showing luxury coastal villa on cobalt blue backdrop",
      width: 1024,
      height: 1024,
    },
    coverImage: {
      url: "/images/kaden-1.png",
      alt: "Kaden Residences hero and philosophy web design mockups",
    },
    showcaseImages: [
      {
        url: "/images/kaden-1.png",
        alt: "Kaden Residences architecture hero and editorial philosophy screens",
      },
      {
        url: "/images/kaden-2.png",
        alt: "Kaden Residences measured dossier and architecture disciplines views",
      },
    ],
    imageGallery: [
      {
        url: "/images/kaden-1.png",
        alt: "Kaden Residences hero — Architecture you live inside",
      },
      {
        url: "/images/kaden-2.png",
        alt: "Kaden Residences property specifications and four architectural disciplines",
      },
      {
        url: "/images/kaden-3.png",
        alt: "Kaden Residences curated estates index and private consultation banner",
      },
      {
        url: "/images/kaden-4.png",
        alt: "Kaden Residences location telemetry and architectural footer system",
      },
    ],
    caseStudyBlocks: [
      {
        _type: "storySplitBlock",
        _key: "kaden-context",
        eyebrow: "02 — KADEN RESIDENCES · OVERVIEW",
        headline: "CALM, INFORMATIVE, AND TRUSTWORTHY REAL-ESTATE DISCOVERY.",
        underlinedPhrase: "TRUSTWORTHY",
        tapeWord: "KADEN",
        noteText: "property discovery & lead generation · redesign concept.",
        sidePhoto: {
          url: "/images/kaden-1.png",
          alt: "Kaden Residences hero and philosophy presentation mockups",
        },
        bodyParagraphs: [
          "Project type: Real estate website UX/UI redesign concept · Category: Property discovery and lead generation · Website reviewed: Kaden Boriss Real Estate.",
          "An editorial architecture for property discovery designed to move high-consideration visitors clearly from intent (buy, invest, or explore) to transparent specifications and advisor enquiries.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-01",
        variant: "paper",
        eyebrow: "01",
        heading: "The problem",
        paragraphs: [
          "Real-estate visitors are making a high-consideration decision. They need to understand the offering, compare relevant property options, assess location and lifestyle fit, and feel confident enough to contact an advisor.",
          "The reviewed Kaden Boriss Real Estate website introduces the company, presents property categories such as villas, off-plan projects, ready-to-move homes and apartments, features selected listings, describes services, and provides consultation/contact actions.",
        ],
        calloutQuote:
          "Design hypothesis: The experience could make property discovery more decision-oriented. Visitors may benefit from a clearer route from their intent (buy, invest, or explore) to relevant properties and the information needed to enquire.",
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-02",
        variant: "forest",
        eyebrow: "02",
        heading: "My idea",
        paragraphs: [
          "Create a premium, editorial real-estate experience that makes browsing feel calm, informative, and trustworthy.",
          "Rather than treating the site as a long company brochure, I would organise it around the visitor’s property goals. Strong imagery can establish aspiration, while structured property details and clear next steps provide the confidence needed to move from inspiration to enquiry.",
        ],
        listTitle: "Key experience ideas",
        items: [
          {
            body: "A focused hero that communicates the brand proposition and offers a direct route to explore properties.",
          },
          {
            body: "Intent-led pathways for home buyers, investors, and visitors exploring developments.",
          },
          {
            body: "Property cards that surface the essentials at a glance.",
          },
          {
            body: "Stronger property detail pages with location, key features, amenities, availability/price context where verified, and enquiry actions.",
          },
          {
            body: "Trust-building content that makes the advisory process and expertise easier to understand.",
          },
          {
            body: "A consistent enquiry flow across listing cards and property detail pages.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-03",
        variant: "blueprint",
        eyebrow: "03",
        heading: "UX strategy and proposed solution",
        paragraphs: [
          "Structuring the site architecture around clear visitor intent and consistent listing comparison:",
        ],
        listTitle: "Information architecture",
        ordered: true,
        items: [
          {
            lead: "Hero —",
            body: "positioning, primary CTA, and a clear way into property discovery.",
          },
          {
            lead: "Explore properties —",
            body: "browse by property type, location, or buying intent.",
          },
          {
            lead: "Featured developments —",
            body: "curated listings with consistent, scannable information.",
          },
          {
            lead: "Why Kaden —",
            body: "services, expertise, process, and trust signals.",
          },
          {
            lead: "Enquire —",
            body: "a focused contact form, consultation CTA, and FAQs.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-04",
        variant: "paper",
        eyebrow: "04",
        heading: "Why these decisions",
        paragraphs: [
          "The design is intended to reduce the effort required to move from broad interest to a relevant property enquiry. Intent-led entry points help visitors orient themselves, consistent listing cards make comparison easier, and dedicated property pages support a more informed decision.",
          "A restrained visual system and high-quality photography can communicate a premium position, but visual polish should support—not replace—transparent property information and credible trust signals.",
        ],
        listTitle: "Success measures to validate after launch",
        ordered: false,
        items: [
          {
            body: "Engagement with property categories and filters.",
          },
          {
            body: "Listing-card to property-detail click-through rate.",
          },
          {
            body: "Enquiry completion rate and quality of submitted leads.",
          },
          {
            body: "Mobile completion rate for the enquiry journey.",
          },
          {
            body: "Visitor ability to identify key property information without assistance.",
          },
        ],
        calloutQuote:
          "These are proposed measurement criteria, not achieved results.",
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-05",
        variant: "moment",
        eyebrow: "05",
        heading: "Reflection and next steps",
        paragraphs: [
          "The key challenge is balancing the emotional side of finding a home with the practical information required for a considered property decision. The next step would be to validate the navigation and listing structure with prospective buyers and investors, then test whether visitors can find a relevant property and submit a contextual enquiry without confusion.",
        ],
      },
      {
        _type: "galleryReelBlock",
        _key: "kaden-reel",
        claimLines: ["REFINED SPACES.", "CONFIDENT DECISIONS."],
        badgeTitle: "KADEN",
        badgeSubtitle: "REAL ESTATE WEB",
        noteText: "all four bespoke UI mockups across hero, specs, listings & location.",
        images: [
          {
            url: "/images/kaden-1.png",
            alt: "Kaden Residences hero and philosophy editorial screens",
            width: 1672,
            height: 941,
          },
          {
            url: "/images/kaden-2.png",
            alt: "Kaden Residences measured residence specifications mockup",
            width: 1672,
            height: 941,
          },
          {
            url: "/images/kaden-3.png",
            alt: "Kaden Residences selected estates and private enquiry flow",
            width: 1671,
            height: 941,
          },
          {
            url: "/images/kaden-4.png",
            alt: "Kaden Residences location telemetry and architectural footer",
            width: 1671,
            height: 941,
          },
        ],
      },
      {
        _type: "impactMetricsBlock",
        _key: "kaden-impact",
        eyebrow: "PROJECT IMPACT & METRICS",
        categoryLabel: "Website Design & Conversion Optimisation",
        heading: "PROJECTED IMPACT & DESIGN TARGETS",
        supportingLabel:
          "Reducing user friction and creating a more effective conversion journey.",
        disclaimer:
          "Illustrative design targets & projected UX objectives — not measured production outcomes.",
        metrics: [
          {
            prefix: "+",
            value: 20,
            suffix: "%",
            description: "Projected conversion rate improvement.",
          },
          {
            prefix: "+",
            value: 30,
            suffix: "%",
            description: "Projected CTA click-through improvement.",
          },
          {
            prefix: "-",
            value: 25,
            suffix: "%",
            description: "Projected bounce rate reduction.",
          },
        ],
      },
    ],
    featured: true,
    displayOrder: 3,
    status: "published",
  },
  {
    _id: "proj-cluk",
    title: "CLUK.",
    slug: "cluk",
    descriptorWord: "FRIED DIFFERENT.",
    discLabel: "CLUK.",
    discSubLabel: "FRIED CHICKEN",
    category: categories[3],
    year: "2026",
    role: "Brand Identity & Art Direction",
    duration: "Self-Initiated",
    clientOrContext: "Food & Beverage — QSR · Self-Initiated Conceptual Project",
    description:
      "CLUK. is a fictional fried chicken and wings brand built around one simple idea: fast food doesn't have to look or feel ordinary.",
    tags: ["BRAND STRATEGY", "VISUAL IDENTITY", "PACKAGING", "ART DIRECTION"],
    thumbnail: {
      url: "/images/cluk-thumb.png",
      alt: "CLUK. fried chicken basket and sunglasses chicken mascot lockup",
      width: 1519,
      height: 1036,
    },
    coverImage: {
      url: "/images/cluk-subway-campaign.png",
      alt: "CLUK. subway campaign triptych posters and branded hoodie",
      width: 1724,
      height: 912,
    },
    showcaseImages: [
      {
        url: "/images/cluk-packaging.png",
        alt: "CLUK. pop-art packaging suite including bags, bucket, box, fries, cups, dips, wrapper, and loyalty card",
        width: 1577,
        height: 997,
      },
      {
        url: "/images/cluk-merch-bottle.png",
        alt: "CLUK. neon acid-lime insulated bottle covered in custom stickers",
        width: 1339,
        height: 1174,
      },
    ],
    imageGallery: [
      {
        url: "/images/cluk-thumb.png",
        alt: "CLUK. complete hero brand identity and neon basket showcase",
        width: 1519,
        height: 1036,
      },
      {
        url: "/images/cluk-fried-different.png",
        alt: "CLUK. three-panel pop-art comic strip poster: It's Fried Different",
        width: 1197,
        height: 1314,
      },
      {
        url: "/images/cluk-color-palette.png",
        alt: "CLUK. official color palette, logo variations, mascot, and graphic language board",
        width: 1536,
        height: 1024,
      },
      {
        url: "/images/cluk-font-palette.png",
        alt: "CLUK. typography hierarchy specimen featuring Anton, Space Grotesk, and Over the Rainbow",
        width: 1536,
        height: 1024,
      },
      {
        url: "/images/cluk-packaging.png",
        alt: "CLUK. full takeaway packaging system family",
        width: 1577,
        height: 997,
      },
      {
        url: "/images/cluk-merch-bottle.png",
        alt: "CLUK. acid-lime sticker bottle and merchandise showcase",
        width: 1339,
        height: 1174,
      },
      {
        url: "/images/cluk-subway-campaign.png",
        alt: "CLUK. subway tile wall tri-poster advertising campaign",
        width: 1724,
        height: 912,
      },
    ],
    caseStudyBlocks: [
      {
        _type: "storySplitBlock",
        _key: "cluk-01-overview",
        eyebrow: "01 — PROJECT OVERVIEW · CONCEPTUAL QSR BRAND",
        headline: "FAST FOOD DOESN'T HAVE TO LOOK OR FEEL ORDINARY.",
        tapeWord: "CLUK.",
        noteText: "self-initiated conceptual project · F&B QSR · brand identity & packaging",
        sidePhoto: {
          url: "/images/cluk-thumb.png",
          alt: "CLUK. fried chicken & wings basket framed with bold mascot wordmark",
          width: 1519,
          height: 1036,
        },
        bodyParagraphs: [
          "CLUK. is a self-initiated fictional fried chicken and wings brand conceptualised and designed from scratch around one core premise: fast food doesn't have to look or feel ordinary.",
          "The goal was to build a brand that feels unapologetically bold, playful, and rebellious—connecting with Gen Z and young professionals who gravitate toward expressive visual identities and memorable food culture.",
          "Built across Brand Strategy, Visual Identity, Logo Design, Typography, Packaging, Campaign Design, and Merchandise, the system needed to own a crowded fried-chicken category while staying unmistakable across every physical and digital touchpoint.",
        ],
      },
      {
        _type: "brandShowcaseChapterBlock",
        _key: "cluk-02-idea",
        eyebrow: "02 — THE IDEA",
        heading: "NOT JUST ANOTHER CHICKEN BRAND.",
        intro:
          "Instead of repeating the familiar red-and-yellow fast-food formula, CLUK. takes cues from pop art, oversized display typography, playful comic illustrations, unexpected colour pairings, and a sunglasses-wearing chicken mascot.",
        variant: "light",
        chapters: [
          {
            code: "BRAND THOUGHT",
            subtitle: "Positioning & Personality",
            title: "CHALLENGING CONVENTIONAL QSR CODES.",
            description:
              "Every graphic touchpoint expresses a single central attitude built on three personality pillars: Bold in scale and contrast, Playful through comic humour and characters, and Rebellious against predictable quick-service tropes.",
            callout: "FRIED DIFFERENT.",
            highlights: [
              "Bold — Loud contrast & oversized impact",
              "Playful — Comic mascot & sticker culture",
              "Rebellious — Breaking QSR red-and-yellow conventions",
            ],
            image: {
              url: "/images/cluk-fried-different.png",
              alt: "CLUK. comic poster reading This isn't just fried chicken — It's Fried Different",
              width: 1197,
              height: 1314,
            },
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "cluk-03-challenge",
        variant: "forest",
        eyebrow: "03 — THE CHALLENGE",
        heading: "SIX CREATIVE TESTS THE IDENTITY HAD TO PASS.",
        paragraphs: [
          "Designing a conceptual QSR identity required balancing loud shelf presence with disciplined system rules so every touchpoint remained coherent without feeling sterile or juvenile.",
        ],
        items: [
          {
            lead: "Category differentiation:",
            body: "Stand out immediately inside a visually crowded and homogeneous fried chicken market.",
          },
          {
            lead: "Digitally native appeal:",
            body: "Resonate authentically with a younger Gen Z and young-professional audience.",
          },
          {
            lead: "Expressive maturity:",
            body: "Feel playful, witty, and irreverent without drifting into something childish.",
          },
          {
            lead: "Physical durability:",
            body: "Remain instantly recognisable across takeaway packaging, street posters, and merchandise.",
          },
          {
            lead: "Structured flexibility:",
            body: "Maintain tight brand recognition while leaving room for spontaneous campaign experimentation.",
          },
          {
            lead: "Beyond the product:",
            body: "Build a memorable brand personality that people want to wear and share—not merely sell fried chicken.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "cluk-04-approach",
        variant: "blueprint",
        eyebrow: "04 — MY APPROACH",
        heading: "FROM BRAND POSITIONING TO COMPLETE SYSTEM.",
        paragraphs: [
          "As a self-initiated design direction exercise, CLUK. moved linearly from strategic positioning into expressive exploration, codified identity rules, and tangible multi-format applications.",
        ],
        listTitle: "Four-stage design process",
        ordered: true,
        items: [
          {
            lead: "01 — Brand Discovery & Positioning:",
            body: "Defined the Gen Z target audience, rebellious personality traits, voice tone, and the core 'Fried Different.' brand stance.",
          },
          {
            lead: "02 — Visual Exploration:",
            body: "Tested pop-art compositions, comic-book panels and bursts, expressive display typography, unexpected neon/pastel colour contrast, and character-driven motifs.",
          },
          {
            lead: "03 — Identity Development:",
            body: "Crafted the heavy italic CLUK. wordmark, sunglasses chicken mascot, six-colour brand palette, three-tier typography hierarchy, and reusable sticker/halftone graphic kit.",
          },
          {
            lead: "04 — Brand Applications:",
            body: "Translated the identity across eight coordinated packaging pieces, lifestyle merchandise, underground transit posters, and conceptual social templates.",
          },
        ],
      },
      {
        _type: "galleryReelBlock",
        _key: "cluk-visuals-gallery",
        variant: "dark",
        hideHeader: true,
        claimLines: [],
        badgeTitle: "CLUK.",
        badgeSubtitle: "FRIED CHICKEN",
        noteText: "",
        images: [
          {
            url: "/images/cluk-color-palette.png",
            alt: "CLUK. official color palette, logo variations, mascot, and graphic language board",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/cluk-font-palette.png",
            alt: "CLUK. typography hierarchy specimen featuring Anton, Space Grotesk, and Over the Rainbow",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/cluk-packaging.png",
            alt: "CLUK. full takeaway packaging system family",
            width: 1577,
            height: 997,
          },
          {
            url: "/images/cluk-merch-bottle.png",
            alt: "CLUK. acid-lime sticker bottle and merchandise showcase",
            width: 1339,
            height: 1174,
          },
          {
            url: "/images/cluk-subway-campaign.png",
            alt: "CLUK. subway tile wall tri-poster advertising campaign",
            width: 1724,
            height: 912,
          },
          {
            url: "/images/cluk-thumb.png",
            alt: "CLUK. complete hero brand identity and neon basket showcase",
            width: 1519,
            height: 1036,
          },
        ],
      },
    ],
    featured: true,
    displayOrder: 4,
    status: "published",
    seo: {
      metaTitle: "CLUK. — Brand Identity & Packaging Case Study",
      metaDescription:
        "Self-initiated conceptual brand identity, packaging system, visual language, and campaign art direction for CLUK. fried chicken & wings.",
    },
  },
];

export const homepageData: HomepageData = {
  heroKickerLeft: "DESIGNER WHO",
  heroKickerRight: "CRAFTS CLARITY",
  heroDisplayLines: ["DESIGN", "THAT STICKS"],
  stickyNoteTitle: "DESIGN NOTES",
  stickyNoteItems: [
    "understand real people first",
    "untangle messy flows",
    "sweat every micro-detail",
  ],
  heroArtworkCaption: "sketching ideas on paper before pixels.",
  heroArtworkImage: {
    url: "/images/hero-sketches.jpg",
    alt: "Hand-painted UI wireframe sketches and botanical gouache studies",
  },
  philosophyHeadline:
    "MESSY FLOWS, COMPLEX PRODUCTS, EVERYDAY FRICTION. I DESIGN CLARITY THAT ALWAYS STICKS.",
  philosophySubNote: "human-centered craft. thoughtful systems — not noise.",
  waveTickerText: "DESIGN • DEVELOP • CREATE • EXPERIMENT • ",
  selectedWorkChip: "WHAT I DO",
  selectedWorkPrompt: "ROLL IT!",
  explorerTitle: "EXPLORE BY DISCIPLINE",
  explorerCueText: "pick a project!",
  processChip: "HOW I WORK",
  processIntroHeadline: ["FOUR STAGES FROM", "HUMAN INSIGHT TO LAUNCH."],
  processStages: [
    {
      stepNumber: "01",
      title: "RESEARCH",
      noteText: "listen to real habits, never assume.",
      summary:
        "Contextual interviews, usability audits, and field observation to uncover unspoken friction.",
      cardImage: {
        url: "/images/process-research.jpg",
        alt: "UX research sticky notes and user journey mapping",
      },
      secondaryImage: {
        url: "/images/hero-sketches.jpg",
        alt: "Discovery sketches and visual notes",
      },
      stickerLabel: "DISCOVERY",
      tapeVariant: "masking",
    },
    {
      stepNumber: "02",
      title: "DEFINE",
      noteText: "turn raw notes into crisp direction.",
      summary:
        "Synthesizing findings into clear problem framing, information architecture, and user flows.",
      cardImage: {
        url: "/images/studio-desk.jpg",
        alt: "Information architecture notebooks and flow cards",
      },
      secondaryImage: {
        url: "/images/project-kaden.jpg",
        alt: "Structured real-estate web hierarchy",
      },
      stickerLabel: "STRUCTURE",
      tapeVariant: "black",
    },
    {
      stepNumber: "03",
      title: "DESIGN",
      noteText: "typography, hierarchy, tactile feel.",
      summary:
        "Exploring high-craft interfaces, component states, motion choreography, and accessible systems.",
      cardImage: {
        url: "/images/project-studiokit.jpg",
        alt: "Design system color tokens and UI states",
      },
      secondaryImage: {
        url: "/images/pawpal-ui-showcase.jpg",
        alt: "PawPal pet care mobile interface system",
        width: 1024,
        height: 576,
      },
      stickerLabel: "CRAFT UI",
      tapeVariant: "kraft",
    },
    {
      stepNumber: "04",
      title: "BUILD",
      noteText: "ship living experiences with engineers.",
      summary:
        "Interactive prototypes, GSAP motion specs, clean design-to-code handoff, and launch polish.",
      cardImage: {
        url: "/images/process-prototype.jpg",
        alt: "Interactive smartphone prototype testing",
      },
      secondaryImage: {
        url: "/images/project-booknook.jpg",
        alt: "Polished production interface",
      },
      stickerLabel: "SHIP IT",
      tapeVariant: "masking",
    },
  ],
  aboutTeaserHeadline: "HELLO, I'M SATYAM!",
  aboutTeaserCopy:
    "Product Designer & UI/UX Designer focused on understanding people, solving meaningful problems, and crafting digital experiences with warmth and clarity.",
  aboutTeaserCtaLabel: "MEET SATYAM",
  aboutTeaserImage: {
    url: "/images/about-character.jpg",
    alt: "Portrait of Satyam, Product Designer holding sketchbook and tablet",
  },
  contactCtaChip: "GET IN TOUCH",
  contactCtaHeadlineLines: ["LET'S MAKE", "IT STICK!"],
  contactCtaSubCopy: "Available for product design roles, freelance systems & creative collaborations.",
  contactCtaButtonLabel: "START A CONVERSATION",
};

export const aboutPageData: AboutPageData = {
  heroDisplayLines: ["UNDERSTANDING", "PEOPLE FIRST"],
  heroSubLine: "PRODUCT DESIGNER — UI/UX ARCHITECT",
  heroHandNote: "simple tools deserve thoughtful human craft.",
  portraitImage: {
    url: "/images/about-character.jpg",
    alt: "Portrait of Satyam, Product Designer",
  },
  deskCollageImage: {
    url: "/images/studio-desk.jpg",
    alt: "Satyam product design studio desk",
  },
  sketchImage: {
    url: "/images/hero-sketches.jpg",
    alt: "Hand-painted design system and wireframe sketches",
  },
  conveyorRowTop: [
    {
      index: "01",
      headline: "GENERIC TEMPLATES.",
      size: "med",
    },
    {
      image: {
        url: "/images/pawpal-ui-showcase.jpg",
        alt: "PawPal pet care mobile screens",
        width: 1024,
        height: 576,
      },
      size: "sm",
    },
    {
      index: "02",
      headline: "CLUTTERED DASHBOARDS THAT BURY WHAT MATTERS.",
      size: "xxl",
    },
    {
      image: {
        url: "/images/process-research.jpg",
        alt: "User research workshop",
      },
      size: "xl",
    },
  ],
  conveyorRowBottom: [
    {
      image: {
        url: "/images/project-scoopclub.jpg",
        alt: "Scoop Club web product",
      },
      size: "xl",
    },
    {
      index: "03",
      headline: "INTERFACES WITHOUT SOUL.",
      caption: "every pixel should earn its place.",
      size: "med",
    },
    {
      image: {
        url: "/images/project-studiokit.jpg",
        alt: "Studio Kit design tokens",
      },
      size: "sm",
    },
    {
      image: {
        url: "/images/project-booknook.jpg",
        alt: "Booknook reading UI",
      },
      size: "med",
    },
  ],
  reasonKicker: "MY BELIEF",
  reasonHeadlineLines: ["THAT'S WHY", "DESIGN", "MATTERS."],
  reimagineStatement:
    "TO TURN COMPLEX DIGITAL WORKFLOWS INTO SOMETHING CLEAR, TACTILE AND DEEPLY HUMAN.",
  valueBandText: "I DON'T JUST MAKE SCREENS PRETTIER. I AIM TO BE ",
  valuePillars: [
    {
      number: "01",
      title: "CLEARER",
      description: "Information hierarchy that respects attention and cuts cognitive load.",
      bgHex: "#EFE096",
      innerBgHex: "#D47A42",
      inkHex: "#3E3314",
      iconKey: "clarity",
    },
    {
      number: "02",
      title: "RESEARCHED",
      description: "Grounded in real conversations, field workflows, and usability validation.",
      bgHex: "#C7D6CC",
      innerBgHex: "#2C3A6E",
      inkHex: "#173B2A",
      iconKey: "research",
    },
    {
      number: "03",
      title: "CRAFTED",
      description: "Intentional typography, tactile interaction details, and resilient systems.",
      bgHex: "#E9EBDD",
      innerBgHex: "#D47A42",
      inkHex: "#173B2A",
      iconKey: "craft",
    },
    {
      number: "04",
      title: "MORE HUMAN",
      description: "Warm, accessible products engineered for real hands and real moments.",
      bgHex: "#B7D77A",
      innerBgHex: "#173B2A",
      inkHex: "#173B2A",
      iconKey: "human",
    },
  ],
  bioHeadline: "DESIGNING FROM FIRST PRINCIPLES TO PRODUCTION POLISH.",
  bioParagraphs: [
    "I'm Satyam, a product and UI/UX designer who enjoys getting close to messy real-world problems before opening a design tool. Whether mapping household routines for a mobile companion or untangling financial cashflow for solo studios, my goal is the same: make the complex feel calm, legible, and strangely delightful to use.",
    "Across product design, interaction systems, and frontend collaboration, I pair structured user research with expressive visual direction, strong typographic hierarchy, and clean component architecture built to ship cleanly in React and Next.js.",
  ],
  skillGroups: [
    {
      category: "Product & UX",
      items: [
        "User Research & Synthesis",
        "Information Architecture",
        "User Flows & Wireframing",
        "Usability Testing",
        "Behavioral Product Strategy",
      ],
    },
    {
      category: "Visual & Interaction",
      items: [
        "UI Art Direction",
        "Typography & Grid Systems",
        "Design Systems & Tokens",
        "Micro-interactions & Motion",
        "Interactive Prototyping",
      ],
    },
    {
      category: "Engineering Fluency",
      items: [
        "Figma Variables & Auto-Layout",
        "React & TypeScript",
        "Tailwind CSS & Tokens",
        "GSAP Scroll Choreography",
        "WCAG Accessibility Audits",
      ],
    },
  ],
  experience: [
    {
      period: "2024 — PRESENT",
      role: "Product Designer & Creative UX Lead",
      organization: "Independent Studio Practice",
      summary:
        "Partnering with early-stage founders and product teams to lead 0-to-1 UX discovery, interface architecture, design systems, and interactive web builds.",
    },
    {
      period: "2022 — 2024",
      role: "UI/UX Designer",
      organization: "Digital Product & Fintech Teams",
      summary:
        "Redesigned multi-step onboarding journeys, analytical dashboards, and reusable component libraries across mobile and responsive web applications.",
    },
    {
      period: "2021 — 2022",
      role: "Interaction & Visual Designer",
      organization: "Brand & Digital Experiences",
      summary:
        "Crafted editorial web experiences, interactive launches, typography systems, and responsive visual storytelling.",
    },
  ],
  ctaKicker: "WANT TO BUILD TOGETHER?",
  ctaHeadlineLines: ["EXPLORE", "SELECTED WORK"],
  ctaButtonLabel: "VIEW CASE STUDIES",
};

export const creativeDisciplines: CreativeDiscipline[] = [
  {
    id: "disc-product-design",
    number: "01",
    title: "PRODUCT & UI/UX DESIGN",
    shortStickLabel: "DESIGN",
    stickSubLabel: "PRODUCT UI/UX",
    topHeadline: "IDEAS INTO",
    bottomHeadline: "REALITY",
    metaLabel: "MULTIDISCIPLINARY CREATIVE",
    summary:
      "Multidisciplinary designer and creative developer turning ideas into thoughtful digital experiences through design, technology, motion, and experimentation.",
    capabilities: [
      "Interface design",
      "User experience",
      "Design systems",
      "Prototyping",
    ],
    floatingTags: [
      "PRODUCT THINKING",
      "INTERACTION DESIGN",
      "DIGITAL EXPERIENCES",
    ],
    theme: {
      bg: "#E9EBDD",
      ink: "#173B2A",
      wordColor: "#C8D1BA",
      tagBg: "#B7D77A",
      tagInk: "#173B2A",
      ringColor: "#B7D77A",
      accentColor: "#173B2A",
    },
    visuals: [
      {
        url: "/images/pawpal-ui-showcase.jpg",
        alt: "Product & UI/UX interface mockups and mobile screen systems",
        width: 1024,
        height: 576,
      },
      {
        url: "/images/process-research.jpg",
        alt: "User experience flows, wireframing notes, and research synthesis",
      },
    ],
    exploreHref: "/work/pawpal",
  },
  {
    id: "disc-development",
    number: "02",
    title: "DEVELOPMENT",
    shortStickLabel: "CODE",
    stickSubLabel: "FRONTEND DEV",
    topHeadline: "IDEAS INTO",
    bottomHeadline: "REALITY",
    metaLabel: "MULTIDISCIPLINARY CREATIVE",
    summary:
      "Multidisciplinary designer and creative developer turning ideas into thoughtful digital experiences through design, technology, motion, and experimentation.",
    capabilities: [
      "HTML, CSS & JavaScript",
      "React",
      "Interactive websites",
      "Frontend development",
    ],
    floatingTags: [
      "CREATIVE CODING",
      "DIGITAL EXPERIENCES",
      "EXPERIMENTATION",
    ],
    theme: {
      bg: "#173B2A",
      ink: "#F5F4EB",
      wordColor: "#285842",
      tagBg: "#B7D77A",
      tagInk: "#173B2A",
      ringColor: "#B7D77A",
      accentColor: "#B7D77A",
    },
    visuals: [
      {
        url: "/images/skill-development.jpg",
        alt: "React components, interactive web code snippets, and browser preview",
      },
      {
        url: "/images/project-kaden.jpg",
        alt: "Kaden Residences interactive web interface and layout build",
      },
    ],
    exploreHref: "/work/kaden-residences",
  },
  {
    id: "disc-video-editing",
    number: "03",
    title: "VIDEO EDITING",
    shortStickLabel: "EDIT",
    stickSubLabel: "STORYTELLING",
    topHeadline: "IDEAS INTO",
    bottomHeadline: "REALITY",
    metaLabel: "MULTIDISCIPLINARY CREATIVE",
    summary:
      "Multidisciplinary designer and creative developer turning ideas into thoughtful digital experiences through design, technology, motion, and experimentation.",
    capabilities: [
      "Video storytelling",
      "Promotional videos",
      "Content editing",
      "Visual storytelling",
    ],
    floatingTags: [
      "VISUAL STORYTELLING",
      "EXPERIMENTATION",
      "DIGITAL EXPERIENCES",
    ],
    theme: {
      bg: "#DED7C5",
      ink: "#173B2A",
      wordColor: "#C4BCA7",
      tagBg: "#173B2A",
      tagInk: "#F5F4EB",
      ringColor: "#B7D77A",
      accentColor: "#173B2A",
    },
    visuals: [
      {
        url: "/images/skill-video.jpg",
        alt: "Video editing multi-track timeline, color grading dial, and storyboard frames",
      },
      {
        url: "/images/process-prototype.jpg",
        alt: "Visual pacing studies, campaign cuts, and tactile studio tools",
      },
    ],
    exploreHref: "/work/scoop-club",
  },
  {
    id: "disc-3d-modeling",
    number: "04",
    title: "3D MODELING",
    shortStickLabel: "3D",
    stickSubLabel: "3D STUDIO",
    topHeadline: "IDEAS INTO",
    bottomHeadline: "REALITY",
    metaLabel: "MULTIDISCIPLINARY CREATIVE",
    summary:
      "Multidisciplinary designer and creative developer turning ideas into thoughtful digital experiences through design, technology, motion, and experimentation.",
    capabilities: [
      "3D objects",
      "Product visualization",
      "3D compositions",
      "Rendering",
    ],
    floatingTags: [
      "EXPERIMENTATION",
      "CREATIVE CODING",
      "DIGITAL EXPERIENCES",
    ],
    theme: {
      bg: "#C7D6CC",
      ink: "#173B2A",
      wordColor: "#9FB3A6",
      tagBg: "#173B2A",
      tagInk: "#B7D77A",
      ringColor: "#173B2A",
      accentColor: "#B7D77A",
    },
    visuals: [
      {
        url: "/images/skill-3d.jpg",
        alt: "Sculptural 3D rendered objects, glossy materials, and product visualization",
      },
      {
        url: "/images/project-studiokit.jpg",
        alt: "3D composition studies and dimensional lighting blocks",
      },
    ],
    exploreHref: "/work/kaden-residences",
  },
  {
    id: "disc-motion-graphics",
    number: "05",
    title: "MOTION GRAPHICS",
    shortStickLabel: "MOTION",
    stickSubLabel: "ANIMATION",
    topHeadline: "IDEAS INTO",
    bottomHeadline: "REALITY",
    metaLabel: "MULTIDISCIPLINARY CREATIVE",
    summary:
      "Multidisciplinary designer and creative developer turning ideas into thoughtful digital experiences through design, technology, motion, and experimentation.",
    capabilities: [
      "Motion design",
      "Micro-interactions",
      "Animation",
      "Visual effects",
    ],
    floatingTags: [
      "INTERACTION DESIGN",
      "VISUAL STORYTELLING",
      "EXPERIMENTATION",
    ],
    theme: {
      bg: "#B7D77A",
      ink: "#173B2A",
      wordColor: "#97B858",
      tagBg: "#173B2A",
      tagInk: "#F5F4EB",
      ringColor: "#F5F4EB",
      accentColor: "#173B2A",
    },
    visuals: [
      {
        url: "/images/skill-motion.jpg",
        alt: "Motion graphics easing curves, keyframe cards, and animated micro-interaction frames",
      },
      {
        url: "/images/project-habitnest.jpg",
        alt: "Interactive motion study and tactile state transitions",
      },
    ],
    exploreHref: "/work/pawpal",
  },
];
