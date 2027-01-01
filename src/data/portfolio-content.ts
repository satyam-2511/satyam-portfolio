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
  availabilityText:
    "Open for Product Designer Roles, SaaS & AI Design Partnerships",
  copyrightText:
    "Copyright © 2026 Satyam Sharma. Designed and engineered with Next.js and GSAP.",
  enablePreloader: true,
  enableCustomCursor: true,
  defaultSeo: {
    metaTitle:
      "Satyam Sharma — Product Designer & UI/UX Designer Portfolio",
    metaDescription:
      "Product Designer & UI/UX Architect portfolio of Satyam Sharma: UX research, SaaS & AI flows, dashboards, design systems, and interactive prototypes.",
    keywords: [
      "Product Designer",
      "UI UX Designer",
      "UI UX Designer Portfolio",
      "Product Design Portfolio",
      "UX Designer",
      "User Experience Designer",
      "Digital Product Designer",
      "UI UX Design Specialist",
      "User Research",
      "Interaction Design",
      "Interface Design",
      "Design Systems",
      "Wireframing",
      "Prototyping",
      "Usability Testing",
      "Responsive Web Design",
      "Dashboard Design",
      "SaaS Product Design",
      "AI Product Design",
      "Data Visualization",
      "User Centred Design",
      "Design Thinking",
      "Product Strategy",
      "Satyam Sharma",
    ],
    ogImage: {
      url: "/images/studio-desk.jpg",
      alt: "Satyam Sharma — Product Designer and UI/UX Architect portfolio workspace with wireframes and design systems",
      width: 1152,
      height: 864,
    },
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
        alt: "Hand-drawn UI wireframe sketches and product exploration notes by Satyam Sharma",
      },
    },
    {
      label: "PROCESS",
      href: "/#process",
      hoverThumb: {
        url: "/images/process-research.jpg",
        alt: "User research synthesis board, interviews, and user journey mapping",
      },
    },
    {
      label: "WORK",
      href: "/#work-explorer",
      hoverThumb: {
        url: "/images/pawpal-ui-ux-mobile-interface-overview.jpg",
        alt: "PawPal pet care companion mobile product design screens",
        width: 1024,
        height: 576,
      },
    },
    {
      label: "ABOUT",
      href: "/#about",
      hoverThumb: {
        url: "/images/about-character.jpg",
        alt: "Portrait illustration of Satyam Sharma, Product Designer and UI/UX Architect",
      },
    },
    {
      label: "CONTACT",
      href: "/#contact",
      hoverThumb: {
        url: "/images/studio-desk.jpg",
        alt: "Product design desk setup with mobile prototypes, notebooks, and colour tokens",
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
    description:
      "User-centred iOS and Android digital products grounded in user research, clear information architecture, and everyday habits.",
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
    description:
      "Responsive web design, AI-assisted product storytelling, and conversion-focused interactive digital products.",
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
    description:
      "Editorial responsive web platforms structured for high-consideration property discovery, data clarity, and lead generation.",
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
    description:
      "Cohesive brand systems, packaging architecture, typography hierarchy, and art-directed visual campaigns.",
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
    clientOrContext: "Mobile Product Design · Pet Care Companion App",
    description:
      "Designing a calm mobile pet care companion that replaces scattered checklists with a shared household timeline for feeding, walks, and veterinary records.",
    tags: [
      "USER RESEARCH",
      "MOBILE UI DESIGN",
      "INTERACTION DESIGN",
      "PROTOTYPING",
    ],
    livePreviewUrl: "https://pawpal-neon.vercel.app/",
    thumbnail: {
      url: "/images/pawpal-pet-care-mobile-app-suite-showcase.png",
      alt: "PawPal mobile pet care companion app suite displaying shared routines, health records, and live walk tracking",
      width: 1672,
      height: 941,
    },
    coverImage: {
      url: "/images/pawpal-pet-care-mobile-app-suite-showcase.png",
      alt: "PawPal iOS and Android UI design showcase for multi-caregiver households",
      width: 1672,
      height: 941,
    },
    showcaseImages: [
      {
        url: "/images/pawpal-pet-care-mobile-app-suite-showcase.png",
        alt: "PawPal pet care companion screens covering daily care, activity tracking, and medical history",
        width: 1672,
        height: 941,
      },
      {
        url: "/images/pawpal-shared-pet-routine-home-dashboard.png",
        alt: "PawPal home dashboard screen showing Milo's daily care log, vaccine status, and caregiver switcher",
        width: 1448,
        height: 1086,
      },
    ],
    imageGallery: [
      {
        url: "/images/pawpal-pet-care-mobile-app-suite-showcase.png",
        alt: "PawPal full mobile product UI suite across pet profiles, daily activity logs, and settings",
        width: 1672,
        height: 941,
      },
      {
        url: "/images/pawpal-shared-pet-routine-home-dashboard.png",
        alt: "PawPal home dashboard with pet vitals, vaccination card, and one-tap care actions",
        width: 1448,
        height: 1086,
      },
      {
        url: "/images/pawpal-activity-hub-health-records-screens.png",
        alt: "PawPal activity hub timeline paired with structured pet health and medication records",
        width: 1448,
        height: 1086,
      },
      {
        url: "/images/pawpal-live-walk-gps-multi-pet-screens.png",
        alt: "PawPal live GPS walk tracker and multi-pet household profile switcher screens",
        width: 1230,
        height: 1278,
      },
      {
        url: "/images/pawpal-profile-settings-caregiver-screens.png",
        alt: "PawPal caregiver account management and clinic sharing privacy settings screens",
        width: 1448,
        height: 1086,
      },
    ],
    seo: {
      metaTitle: "PawPal — Mobile Product Design & UX Case Study",
      metaDescription:
        "UX research, interaction design, and mobile interface system for PawPal—helping multi-person households share pet feeding, walks, and health records.",
      keywords: [
        "PawPal UX Case Study",
        "Mobile Product Design",
        "UI UX Designer Portfolio",
        "User Research",
        "Interaction Design",
        "Design Systems",
        "Prototyping",
      ],
      ogImage: {
        url: "/images/pawpal-pet-care-mobile-app-suite-showcase.png",
        alt: "PawPal mobile product design case study preview",
        width: 1672,
        height: 941,
      },
    },
    caseStudyBlocks: [
      {
        _type: "storySplitBlock",
        _key: "pawpal-01-intro",
        eyebrow: "01 · THE INTRODUCTION",
        headline: "CARING FOR A PET IS SHARED WORK, NOT ONE PERSON'S MEMORY.",
        underlinedPhrase: "SHARED WORK",
        tapeWord: "CARE",
        noteText: "interviews showed sticky notes on fridges still beat complex apps.",
        sidePhoto: {
          url: "/images/pawpal-shared-pet-routine-home-dashboard.png",
          alt: "PawPal home interface showing vitals, vaccine status, and shared quick care actions",
          width: 1448,
          height: 1086,
        },
        bodyParagraphs: [
          "Most pet care tools assume a single dedicated owner sits down at a desk to log spreadsheets. In actual homes, morning feeds, evening walks, and medication doses bounce continuously between partners, roommates, family members, and pet sitters.",
          "PawPal began as a mobile product design exploration into one deceptively simple question: how do you replace guilt-inducing checklists and scattered WhatsApp pings with a calm companion people actually glance at before walking out the door?",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "pawpal-02-challenge",
        variant: "paper",
        eyebrow: "02 · THE CHALLENGE",
        heading: "The problem wasn't caring. It was keeping track together.",
        paragraphs: [
          "A pet’s day rarely follows one neat timetable. Breakfast happens around rushed commutes, afternoon walks shift with meetings, grooming returns every few weeks, and vaccination certificates stay buried inside old clinic emails.",
          "When those details sit across four different notes apps, calendars, and group chats—or inside one person’s memory—someone ends up texting, 'Wait, did Milo already eat?'",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "pawpal-03-discovery",
        variant: "blueprint",
        eyebrow: "03 · THE DISCOVERY",
        heading: "Why kitchen sticky notes beat most apps",
        paragraphs: [
          "Talking through real routines with multi-person households revealed a pattern: people rarely abandoned pet care apps because they forgot about their pets—they abandoned them because logging felt heavier than shouting across the hallway.",
          "Physical habits offered the biggest clue. A sticky note on the fridge worked because it showed one answer at eye level: what just happened, and what needs attention next.",
        ],
        listTitle: "Three core questions every household asked daily",
        ordered: false,
        items: [
          {
            lead: "What needs to happen today?",
            body: "A clear, zero-noise snapshot of the day’s remaining care tasks without digging through menus.",
          },
          {
            lead: "Who handled the last routine?",
            body: "Visible handoff timestamps for feeding, walks, and medication so nobody double-feeds or skips.",
          },
          {
            lead: "Where are the urgent details?",
            body: "One organised home for vaccination records, vet notes, weight history, and clinic access.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "pawpal-04-turning-point",
        variant: "moment",
        eyebrow: "04 · THE TURNING POINT",
        heading: "Shift from solo tracker to shared daily timeline",
        paragraphs: [
          "Earlier wireframe concepts treated PawPal like a structured database with deep sub-folders for diet, exercise, and medical logs. Walking through those flows made the flaw obvious: nobody opens three nested tabs while holding a leash and a coffee mug.",
          "The turning point came when I rebuilt the information architecture around one calm, shared timeline on the home screen—surfacing the next due action upfront while tucking recurring schedules and vet archives one tap underneath.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "pawpal-05-thinking",
        variant: "forest",
        eyebrow: "05 · THE THINKING",
        heading: "Design decisions and intentional trade-offs",
        paragraphs: [
          "To feel genuinely helpful in five-second interactions, PawPal had to favour fast confirmation over rigid data entry.",
        ],
        ordered: false,
        items: [
          {
            lead: "Quick-log first:",
            body: "Placed one-tap care actions directly on the home screen instead of hiding logging behind multi-step forms.",
          },
          {
            lead: "Warm clarity over novelty:",
            body: "Used high-contrast type hierarchy, soft cream surfaces, and restrained warm accents so urgent vet statuses never fight everyday tasks.",
          },
          {
            lead: "Forgiving routines:",
            body: "Avoided punitive red warnings or broken-streak guilt; missed tasks reschedule gracefully for whichever caregiver steps in next.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "pawpal-06-making",
        variant: "blueprint",
        eyebrow: "06 · THE MAKING",
        heading: "Wireframing the system from flows to UI tokens",
        paragraphs: [
          "Starting from paper wireframes, I mapped four connected mobile pillars, then built a lightweight component system anchored in clear type scales, status chips, and accessible touch targets designed for one-handed thumb reach.",
        ],
        listTitle: "Core product flows & screens",
        ordered: true,
        items: [
          {
            lead: "Home timeline —",
            body: "Surfaces Milo’s active vitals, overdue or upcoming tasks, and instant quick-log buttons.",
          },
          {
            lead: "Routine setup —",
            body: "Creates flexible feeding, walking, and medication cadences shared across household members.",
          },
          {
            lead: "Live activity & GPS walk —",
            body: "Logs route progress and movement goals without cluttering the primary care log.",
          },
          {
            lead: "Health profile & clinic settings —",
            body: "Groups vaccinations, prescriptions, caregiver permissions, and data export cleanly.",
          },
        ],
      },
      {
        _type: "galleryReelBlock",
        _key: "pawpal-07-experience",
        claimLines: ["07 · THE FINAL EXPERIENCE", "BUILT FOR KITCHENS & WALKS."],
        badgeTitle: "PAWPAL",
        badgeSubtitle: "PET CARE APP",
        noteText: "all core screens designed for fast morning scans and calm handoffs.",
        images: [
          {
            url: "/images/pawpal-pet-care-mobile-app-suite-showcase.png",
            alt: "PawPal final mobile UI showcase across daily care, activity tracking, and settings",
            width: 1672,
            height: 941,
          },
          {
            url: "/images/pawpal-shared-pet-routine-home-dashboard.png",
            alt: "PawPal home dashboard displaying vitals, vaccine status, mood card, and quick care log",
            width: 1448,
            height: 1086,
          },
          {
            url: "/images/pawpal-activity-hub-health-records-screens.png",
            alt: "PawPal activity tracking dashboard and pet medical health card interfaces",
            width: 1448,
            height: 1086,
          },
          {
            url: "/images/pawpal-live-walk-gps-multi-pet-screens.png",
            alt: "PawPal live GPS walk timer and multi-pet profile switcher screens",
            width: 1230,
            height: 1278,
          },
          {
            url: "/images/pawpal-profile-settings-caregiver-screens.png",
            alt: "PawPal shared caregiver privacy and clinic data sync settings UI",
            width: 1448,
            height: 1086,
          },
        ],
      },
      {
        _type: "impactMetricsBlock",
        _key: "pawpal-08-impact",
        eyebrow: "08 · THE IMPACT",
        categoryLabel: "Pet Care Management Application · Projected UX Targets",
        heading: "PROJECTED IMPACT & DESIGN TARGETS",
        supportingLabel:
          "Illustrative usability goals shaping the speed and calm clarity of daily pet care coordination.",
        disclaimer:
          "Note: These figures represent illustrative UX design targets and benchmark objectives—not verified production telemetry.",
        metrics: [
          {
            value: 40,
            suffix: "%",
            description: "Less time spent searching for and managing pet records.",
          },
          {
            value: 60,
            suffix: "%",
            description: "Faster appointment and recurring routine scheduling.",
          },
          {
            value: 90,
            suffix: "%",
            description: "Target core daily task completion rate.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "pawpal-09-reflection",
        variant: "paper",
        eyebrow: "09 · THE REFLECTION",
        heading: "What PawPal taught me about everyday software",
        paragraphs: [
          "Working through PawPal reinforced that the hardest UX problems rarely need more features—they need sharper subtraction. Stripping out analytics charts that only created clutter left room for one honest, dependable shared timeline.",
          "Next, I would test an interactive prototype across five multi-caregiver households over a full two-week routine to measure real handoff comprehension under morning rush conditions and validate caregiver notification timing.",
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
    clientOrContext: "Responsive Web UX/UI Concept · scoopclub.app",
    description:
      "Reframing an AI-powered dessert loyalty product into a clear, playful responsive web experience that convinces both ice-cream lovers and independent shop owners.",
    tags: [
      "RESPONSIVE WEB DESIGN",
      "AI PRODUCT DESIGN",
      "INTERACTION DESIGN",
      "UX STRATEGY",
    ],
    livePreviewUrl: "https://scoop-club.vercel.app/",
    thumbnail: {
      url: "/images/scoop-club-loyalty-website-ux-redesign-hero.png",
      alt: "Scoop Club responsive loyalty website hero displayed on a laptop with artisanal ice cream pints",
      width: 1536,
      height: 1024,
    },
    coverImage: {
      url: "/images/scoop-club-loyalty-website-ux-redesign-hero.png",
      alt: "Scoop Club website UX/UI redesign concept hero presentation",
      width: 1536,
      height: 1024,
    },
    showcaseImages: [
      {
        url: "/images/scoop-club-loyalty-website-ux-redesign-hero.png",
        alt: "Scoop Club web design concept showing headline storytelling and product visuals",
        width: 1536,
        height: 1024,
      },
      {
        url: "/images/scoop-club-brand-identity-directory-mockup.png",
        alt: "Scoop Club monitor directory UI and dessert shop discovery system",
        width: 1672,
        height: 941,
      },
    ],
    imageGallery: [
      {
        url: "/images/scoop-club-loyalty-website-ux-redesign-hero.png",
        alt: "Scoop Club responsive desktop hero with artisan ice cream photography",
        width: 1536,
        height: 1024,
      },
      {
        url: "/images/scoop-club-brand-identity-directory-mockup.png",
        alt: "Scoop Club flavour and parlor directory desktop experience",
        width: 1672,
        height: 941,
      },
      {
        url: "/images/scoop-club-drop-list-loyalty-reviews-ui.png",
        alt: "Scoop Club community drop list and FAQ section UI",
        width: 1536,
        height: 1024,
      },
      {
        url: "/images/scoop-club-responsive-desktop-mobile-parlors.png",
        alt: "Scoop Club responsive web flow across desktop and mobile devices",
        width: 1536,
        height: 1024,
      },
      {
        url: "/images/scoop-club-ice-cream-loyalty-tablet-experience.png",
        alt: "Scoop Club tablet loyalty rewards and shop rituals experience",
        width: 1536,
        height: 1024,
      },
      {
        url: "/images/scoop-club-signature-flavours-mobile-storytelling.png",
        alt: "Scoop Club mobile-first flavor storytelling and loyalty explanation flow",
        width: 1536,
        height: 1024,
      },
    ],
    seo: {
      metaTitle: "Scoop Club — Responsive Web UX & Loyalty Product Case Study",
      metaDescription:
        "UX audit and responsive web redesign concept for Scoop Club, simplifying how an AI photo-verified loyalty platform speaks to both dessert lovers and independent shop owners.",
      keywords: [
        "Scoop Club Case Study",
        "Responsive Web Design",
        "AI Product Design",
        "UX Strategy",
        "Interaction Design",
        "UI UX Designer Portfolio",
      ],
      ogImage: {
        url: "/images/scoop-club-loyalty-website-ux-redesign-hero.png",
        alt: "Scoop Club web UX/UI redesign concept preview",
        width: 1536,
        height: 1024,
      },
    },
    caseStudyBlocks: [
      {
        _type: "storySplitBlock",
        _key: "scoop-01-intro",
        eyebrow: "01 · THE INTRODUCTION",
        headline: "EVERY SCOOP BRINGS CUSTOMERS CLOSER TO A TREAT.",
        underlinedPhrase: "CLOSER TO A TREAT",
        tapeWord: "SCOOP",
        noteText: "website reviewed: scoopclub.app · two audiences, one reward loop.",
        sidePhoto: {
          url: "/images/scoop-club-brand-identity-directory-mockup.png",
          alt: "Scoop Club brand identity desktop monitor preview with branded pint",
          width: 1672,
          height: 941,
        },
        bodyParagraphs: [
          "Scoop Club is a loyalty platform built for independent ice-cream shops. Customers simply photograph their scoop, AI verification tracks visits toward a reward, and shops validate free treats at the counter with a quick scan.",
          "In this conceptual UX and UI redesign of scoopclub.app, my goal was to make an unfamiliar AI-assisted mechanic feel intuitive, warm, and immediately believable for both casual dessert fans and busy parlor owners.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-02-challenge",
        variant: "paper",
        eyebrow: "02 · THE CHALLENGE",
        heading: "Two very different readers arriving at the same page",
        paragraphs: [
          "A two-sided hospitality product has to persuade two mindsets at once: customers deciding whether earning rewards sounds effortless and fun, and shop owners checking whether counter operations and pilot onboarding will create extra headaches.",
          "When product mechanics, operational ROI, and pilot sign-up details compete in one mixed narrative, visitors work harder than they should to figure out what the product actually does for them.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-03-discovery",
        variant: "blueprint",
        eyebrow: "03 · THE DISCOVERY",
        heading: "Where first-time visitors lost the thread",
        paragraphs: [
          "Reviewing the existing experience against user intent highlighted a straightforward comprehension gap: AI photo verification is easy to use in practice, yet sounds technical when described only in text.",
          "Meanwhile, mobile visitors arriving from shop posters or social posts landed alongside dense B2B merchant copy before ever seeing how simple the customer loop really was.",
        ],
        listTitle: "Observations from the UX review",
        ordered: false,
        items: [
          {
            lead: "Shared hero confusion:",
            body: "Customer rewards and shop-owner workflow benefits blurred together above the fold.",
          },
          {
            lead: "Invisible mechanic:",
            body: "Photo verification needed visual choreography rather than paragraphs explaining computer vision.",
          },
          {
            lead: "Mobile social entry:",
            body: "Real customers discover parlor perks on a phone in line, making fast mobile clarity critical.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-04-turning-point",
        variant: "moment",
        eyebrow: "04 · THE TURNING POINT",
        heading: "Teach the loop visually before asking anyone to convert",
        paragraphs: [
          "Instead of opening with complex tech language or premature signup buttons, I anchored the entire narrative around one memorable line: every scoop brings you closer to a treat.",
          "Once the three-step visual story did its job in seconds, splitting dedicated pathways for Guests and Parlor Owners let each reader inspect only the proof they cared about.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-05-thinking",
        variant: "forest",
        eyebrow: "05 · THE THINKING",
        heading: "Interaction and content decisions that earn trust",
        paragraphs: [
          "Every layout choice aimed to balance joyful brand warmth with structural discipline.",
        ],
        ordered: false,
        items: [
          {
            lead: "Show AI through feedback:",
            body: "Replaced heavy AI buzzwords with tactile micro-interaction cues showing a scoop snap turning into loyalty progress.",
          },
          {
            lead: "Clean audience routing:",
            body: "Separated customer perk explanations from counter workflow benefits so neither story dilutes the other.",
          },
          {
            lead: "Contextual CTAs:",
            body: "Placed consistent, clear actions at natural moments of understanding across both mobile and desktop viewports.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-06-making",
        variant: "blueprint",
        eyebrow: "06 · THE MAKING",
        heading: "Responsive information architecture and web flow",
        paragraphs: [
          "I mapped a five-chapter responsive page flow engineered so mobile social visitors grasp the core promise immediately while shop owners can scan counter simplicity and pilot terms quickly.",
        ],
        listTitle: "Page architecture",
        ordered: true,
        items: [
          {
            lead: "Promise Hero —",
            body: "Warm visual appetite cue, one-line value proposition, and audience entry points.",
          },
          {
            lead: "Visual Walkthrough —",
            body: "Three-step illustrated breakdown showing snap, verification count, and counter scan.",
          },
          {
            lead: "For Customers —",
            body: "Instant progress tracking and reward unlocking without paper punch cards.",
          },
          {
            lead: "For Independent Shops —",
            body: "Minimal counter effort, customer repeat-visit insights, and straightforward pilot setup.",
          },
          {
            lead: "Join & FAQs —",
            body: "Clear answers addressing privacy, counter speed, and pilot availability.",
          },
        ],
      },
      {
        _type: "galleryReelBlock",
        _key: "scoop-07-experience",
        claimLines: ["07 · THE FINAL EXPERIENCE", "PLAYFUL COMMERCE. CLEAR LOYALTY."],
        badgeTitle: "SCOOP CLUB",
        badgeSubtitle: "WEB UX / UI",
        noteText: "all six responsive mockups spanning desktop parlors down to social mobile flows.",
        images: [
          {
            url: "/images/scoop-club-loyalty-website-ux-redesign-hero.png",
            alt: "Scoop Club responsive hero mockup showcasing headline clarity and brand identity",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/scoop-club-brand-identity-directory-mockup.png",
            alt: "Scoop Club parlor discovery and brand directory desktop layout",
            width: 1672,
            height: 941,
          },
          {
            url: "/images/scoop-club-drop-list-loyalty-reviews-ui.png",
            alt: "Scoop Club community drop list and frequently asked questions UI",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/scoop-club-responsive-desktop-mobile-parlors.png",
            alt: "Scoop Club multi-device responsive design across laptop and smartphone",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/scoop-club-ice-cream-loyalty-tablet-experience.png",
            alt: "Scoop Club tablet reward workflow and parlor experience",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/scoop-club-signature-flavours-mobile-storytelling.png",
            alt: "Scoop Club mobile flavor story and customer reward journey",
            width: 1536,
            height: 1024,
          },
        ],
      },
      {
        _type: "impactMetricsBlock",
        _key: "scoop-08-impact",
        eyebrow: "08 · THE IMPACT",
        categoryLabel: "Brand Identity & Digital Experience · Projected UX Targets",
        heading: "PROJECTED IMPACT & DESIGN TARGETS",
        supportingLabel:
          "Measuring comprehension across both everyday dessert customers and busy shop owners.",
        disclaimer:
          "Note: Figures reflect illustrative design objectives and proposed evaluation metrics—not live production results.",
        metrics: [
          {
            value: 95,
            suffix: "%",
            description: "Brand consistency across web and mobile touchpoints.",
          },
          {
            value: 85,
            suffix: "%",
            description: "Target first-visit comprehension of the loyalty flow.",
          },
          {
            value: 25,
            suffix: "%",
            description: "Projected engagement improvement across key interactive sections.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "scoop-09-reflection",
        variant: "paper",
        eyebrow: "09 · THE REFLECTION",
        heading: "Translating AI mechanics into human language",
        paragraphs: [
          "Designing for AI-powered consumer products taught me that users rarely care how smart an algorithm is behind the scenes—they care whether the promise feels predictable and worth trying on their phone in ten seconds.",
          "As a next step, I would run moderated five-minute comprehension tests with both college-age dessert fans and independent shop operators to validate copy clarity and pilot conversion confidence.",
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
    clientOrContext: "Responsive Real Estate Web Concept · Kaden Boriss",
    description:
      "Designing a calm, editorial real estate platform that organises high-value property discovery around buyer and investor intent.",
    tags: [
      "RESPONSIVE WEB DESIGN",
      "DATA VISUALIZATION",
      "INFORMATION ARCHITECTURE",
      "PRODUCT STRATEGY",
    ],
    livePreviewUrl: "https://kaden-residences.vercel.app/",
    thumbnail: {
      url: "/images/project-kaden.jpg",
      alt: "Kaden Residences architectural real estate website preview on a tablet",
      width: 1024,
      height: 1024,
    },
    coverImage: {
      url: "/images/kaden-residences-luxury-real-estate-hero-ui.png",
      alt: "Kaden Residences hero and editorial architecture web design showcase",
      width: 1672,
      height: 941,
    },
    showcaseImages: [
      {
        url: "/images/kaden-residences-luxury-real-estate-hero-ui.png",
        alt: "Kaden Residences luxury villa hero and typographic philosophy screens",
        width: 1672,
        height: 941,
      },
      {
        url: "/images/kaden-residences-property-specifications-ui.png",
        alt: "Kaden Residences structured residence specifications and architecture overview",
        width: 1672,
        height: 941,
      },
    ],
    imageGallery: [
      {
        url: "/images/kaden-residences-luxury-real-estate-hero-ui.png",
        alt: "Kaden Residences hero interface — Architecture you live inside",
        width: 1672,
        height: 941,
      },
      {
        url: "/images/kaden-residences-property-specifications-ui.png",
        alt: "Kaden Residences property specification dossier and four disciplines",
        width: 1672,
        height: 941,
      },
      {
        url: "/images/kaden-residences-curated-estates-listing-ui.png",
        alt: "Kaden Residences curated property listings and private advisor enquiry banner",
        width: 1671,
        height: 941,
      },
      {
        url: "/images/kaden-residences-location-details-footer-ui.png",
        alt: "Kaden Residences location context, neighborhood clarity, and footer architecture",
        width: 1671,
        height: 941,
      },
    ],
    seo: {
      metaTitle: "Kaden Residences — Luxury Real Estate Web UX/UI Case Study",
      metaDescription:
        "UX strategy, information architecture, and editorial web design for Kaden Residences—helping buyers and investors compare villas, apartments, and off-plan properties with clarity.",
      keywords: [
        "Kaden Residences Case Study",
        "Real Estate UX Design",
        "Responsive Web Design",
        "Product Strategy",
        "Information Architecture",
        "UI UX Designer Portfolio",
      ],
      ogImage: {
        url: "/images/kaden-residences-luxury-real-estate-hero-ui.png",
        alt: "Kaden Residences luxury real estate UX/UI case study preview",
        width: 1672,
        height: 941,
      },
    },
    caseStudyBlocks: [
      {
        _type: "storySplitBlock",
        _key: "kaden-01-intro",
        eyebrow: "01 · THE INTRODUCTION",
        headline: "CALM, INFORMATIVE, AND TRUSTWORTHY PROPERTY DISCOVERY.",
        underlinedPhrase: "TRUSTWORTHY",
        tapeWord: "ESTATE",
        noteText: "reviewed Kaden Boriss Real Estate · high-consideration web UX concept.",
        sidePhoto: {
          url: "/images/kaden-residences-luxury-real-estate-hero-ui.png",
          alt: "Kaden Residences hero and philosophy web design showcase",
          width: 1672,
          height: 941,
        },
        bodyParagraphs: [
          "Buying or investing in property is one of the highest-stakes decisions a digital visitor makes. People arrive wanting to sense architectural quality, weigh practical specs side by side, understand neighbourhood fit, and trust the advisor on the other side of the form.",
          "Kaden Residences is an editorial UX/UI redesign concept inspired by reviewing Kaden Boriss Real Estate—transforming a company brochure site into a structured discovery experience.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-02-challenge",
        variant: "paper",
        eyebrow: "02 · THE CHALLENGE",
        heading: "Luxury imagery alone cannot carry a major decision",
        paragraphs: [
          "Many high-end property websites lean almost entirely on full-screen mood photography and sparse poetic copy. While that communicates taste, buyers still need clear answers about ready-to-move homes versus off-plan projects, layout fundamentals, amenities, and exact next steps.",
          "When category exploration and factual listing specifications sit detached from consultation triggers, interested visitors hesitate rather than reaching out to an advisor.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-03-discovery",
        variant: "blueprint",
        eyebrow: "03 · THE DISCOVERY",
        heading: "Auditing distinct buyer and investor pathways",
        paragraphs: [
          "Mapping how Kaden Boriss presented villas, off-plan developments, ready homes, apartments, advisory services, and consultation forms uncovered an architectural gap: all visitors entered through the same narrative regardless of their goal.",
        ],
        listTitle: "Three core visitor intents needing dedicated routes",
        ordered: false,
        items: [
          {
            lead: "Home buyers:",
            body: "Evaluating livability, lifestyle fit, floor-plan specs, and ready-to-move certainty.",
          },
          {
            lead: "Investors:",
            body: "Comparing off-plan launches, advisory oversight, location trajectory, and long-term positioning.",
          },
          {
            lead: "First-time explorers:",
            body: "Learning Kaden’s portfolio breadth and trustworthiness before opening a private conversation.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-04-turning-point",
        variant: "moment",
        eyebrow: "04 · THE TURNING POINT",
        heading: "Organise the site by visitor goal, not internal company structure",
        paragraphs: [
          "Rather than structuring pages as an agency about-us brochure followed by scattered listing links, I redesigned the hierarchy around intent first.",
          "Editorial photography builds architectural atmosphere, while consistent specification cards and transparent advisory milestones give buyers the grounding needed to enquire.",
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-05-thinking",
        variant: "forest",
        eyebrow: "05 · THE THINKING",
        heading: "Balancing architectural restraint with decision clarity",
        paragraphs: [
          "Key UX strategy decisions guiding the system across desktop and mobile:",
        ],
        ordered: false,
        items: [
          {
            lead: "Intent-led entry points:",
            body: "Routed buyers, investors, and explorers cleanly from the first screen without burying property categories.",
          },
          {
            lead: "Scannable listing dossiers:",
            body: "Standardised property cards and spec blocks so visitors compare residences accurately at a glance.",
          },
          {
            lead: "Non-intrusive enquiry momentum:",
            body: "Paired consultation actions contextually beside property details instead of relying on aggressive modal popups.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-06-making",
        variant: "blueprint",
        eyebrow: "06 · THE MAKING",
        heading: "From structured content hierarchy to bespoke UI plates",
        paragraphs: [
          "Designing the interface system meant giving typography, photography ratios, and technical location metrics strict spatial roles so dense property facts stay effortless to read.",
        ],
        listTitle: "Information architecture",
        ordered: true,
        items: [
          {
            lead: "Hero proposition —",
            body: "Clear positioning statement and immediate jump into curated residential categories.",
          },
          {
            lead: "Explore by intent & type —",
            body: "Structured access across villas, off-plan developments, apartments, and ready residences.",
          },
          {
            lead: "Featured estates dossier —",
            body: "Uniform visual framing with location, spatial specs, amenities, and direct viewing CTAs.",
          },
          {
            lead: "Advisory trust & private enquiry —",
            body: "Transparent guidance process leading directly to private consultation booking.",
          },
        ],
      },
      {
        _type: "galleryReelBlock",
        _key: "kaden-07-experience",
        claimLines: ["07 · THE FINAL EXPERIENCE", "REFINED SPACES. CONFIDENT DECISIONS."],
        badgeTitle: "KADEN",
        badgeSubtitle: "REAL ESTATE",
        noteText: "all four bespoke UI mockups across hero, specs, listings, and location clarity.",
        images: [
          {
            url: "/images/kaden-residences-luxury-real-estate-hero-ui.png",
            alt: "Kaden Residences architectural hero and philosophy responsive layout",
            width: 1672,
            height: 941,
          },
          {
            url: "/images/kaden-residences-property-specifications-ui.png",
            alt: "Kaden Residences structured property specifications and architectural disciplines view",
            width: 1672,
            height: 941,
          },
          {
            url: "/images/kaden-residences-curated-estates-listing-ui.png",
            alt: "Kaden Residences curated estate comparison grid and private consultation flow",
            width: 1671,
            height: 941,
          },
          {
            url: "/images/kaden-residences-location-details-footer-ui.png",
            alt: "Kaden Residences neighborhood telemetry and architectural navigation footer",
            width: 1671,
            height: 941,
          },
        ],
      },
      {
        _type: "impactMetricsBlock",
        _key: "kaden-08-impact",
        eyebrow: "08 · THE IMPACT",
        categoryLabel: "Website Design & Conversion Optimisation · Projected UX Targets",
        heading: "PROJECTED IMPACT & DESIGN TARGETS",
        supportingLabel:
          "Benchmarks defined to evaluate lower browsing friction and stronger enquiry confidence.",
        disclaimer:
          "Note: Figures reflect illustrative UX design targets and proposed KPI hypotheses—not measured live site data.",
        metrics: [
          {
            prefix: "+",
            value: 20,
            suffix: "%",
            description: "Projected consultation enquiry conversion improvement.",
          },
          {
            prefix: "+",
            value: 30,
            suffix: "%",
            description: "Projected estate listing to advisor CTA click-through.",
          },
          {
            prefix: "-",
            value: 25,
            suffix: "%",
            description: "Projected early bounce reduction through intent-led routing.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "kaden-09-reflection",
        variant: "paper",
        eyebrow: "09 · THE REFLECTION",
        heading: "Clarity earns trust in high-stakes digital experiences",
        paragraphs: [
          "Designing Kaden Residences showed me that minimalism isn't about hiding information—it's about timing it properly. Buyers welcome generous editorial calm only when key specs, neighbourhood context, and advisor transparency sit right where questions arise.",
          "Next, I would conduct usability walkthroughs with active property buyers and investors to verify whether filtering and dossier cards answer comparison questions on mobile without advisor assistance.",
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
    clientOrContext: "Food & Beverage QSR · Self-Initiated Conceptual Project",
    description:
      "Conceptualising a rebellious pop-art visual identity, packaging suite, mascot, and transit campaign built to prove fast food never has to feel generic.",
    tags: [
      "BRAND STRATEGY",
      "VISUAL IDENTITY",
      "PACKAGING DESIGN",
      "ART DIRECTION",
    ],
    thumbnail: {
      url: "/images/cluk-fried-chicken-brand-identity-mascot-hero.png",
      alt: "CLUK. fried chicken basket and sunglasses chicken mascot visual identity lockup",
      width: 1519,
      height: 1036,
    },
    coverImage: {
      url: "/images/cluk-subway-campaign.png",
      alt: "CLUK. pop-art subway station triptych poster campaign and branded apparel",
      width: 1724,
      height: 912,
    },
    showcaseImages: [
      {
        url: "/images/cluk-packaging.png",
        alt: "CLUK. takeaway packaging system spanning bags, chicken bucket, fries boxes, cups, dip tubs, and loyalty card",
        width: 1577,
        height: 997,
      },
      {
        url: "/images/cluk-merch-bottle.png",
        alt: "CLUK. acid-lime insulated bottle covered in mascot and pop-art brand stickers",
        width: 1339,
        height: 1174,
      },
    ],
    imageGallery: [
      {
        url: "/images/cluk-fried-chicken-brand-identity-mascot-hero.png",
        alt: "CLUK. flagship visual identity lockup featuring crisp fried chicken in neon basket",
        width: 1519,
        height: 1036,
      },
      {
        url: "/images/cluk-fried-different.png",
        alt: "CLUK. comic-strip campaign poster declaring This isn't just fried chicken — It's Fried Different",
        width: 1197,
        height: 1314,
      },
      {
        url: "/images/cluk-color-palette.png",
        alt: "CLUK. official brand colour palette, logo variants, chicken mascot, and graphic language board",
        width: 1536,
        height: 1024,
      },
      {
        url: "/images/cluk-font-palette.png",
        alt: "CLUK. display, UI body, and handwritten typography system board",
        width: 1536,
        height: 1024,
      },
      {
        url: "/images/cluk-packaging.png",
        alt: "CLUK. complete coordinated QSR packaging family mockups",
        width: 1577,
        height: 997,
      },
      {
        url: "/images/cluk-merch-bottle.png",
        alt: "CLUK. branded lifestyle merchandise bottle and custom sticker pack",
        width: 1339,
        height: 1174,
      },
      {
        url: "/images/cluk-subway-campaign.png",
        alt: "CLUK. out-of-home subway transit poster advertising triptych",
        width: 1724,
        height: 912,
      },
    ],
    seo: {
      metaTitle: "CLUK. — Brand Identity, Packaging & Art Direction Case Study",
      metaDescription:
        "Conceptual QSR brand identity case study for CLUK., featuring custom typography, pop-art mascot, packaging system, merchandise, and transit posters.",
      keywords: [
        "CLUK Brand Identity",
        "Packaging Design Portfolio",
        "Art Direction Case Study",
        "Visual Design Systems",
        "Logo and Mascot Design",
        "Product Designer Portfolio",
      ],
      ogImage: {
        url: "/images/cluk-subway-campaign.png",
        alt: "CLUK. brand identity and transit advertising campaign showcase",
        width: 1724,
        height: 912,
      },
    },
    caseStudyBlocks: [
      {
        _type: "storySplitBlock",
        _key: "cluk-01-intro",
        eyebrow: "01 · THE INTRODUCTION",
        headline: "FAST FOOD DOESN'T HAVE TO LOOK OR FEEL ORDINARY.",
        tapeWord: "CLUK.",
        noteText: "self-initiated QSR concept · strategy, identity, packaging & campaign direction.",
        sidePhoto: {
          url: "/images/cluk-fried-chicken-brand-identity-mascot-hero.png",
          alt: "CLUK. bold pop-art wordmark and mascot framed with fried wings basket",
          width: 1519,
          height: 1036,
        },
        bodyParagraphs: [
          "CLUK. started from a simple observation while studying quick-service food branding: almost every fried-chicken counter reaches for the exact same predictable red, yellow, and grease-proof tropes.",
          "As a self-initiated brand identity and art direction project, I designed CLUK. from scratch around one rebellious premise—fast food can carry real graphic culture, unexpected colour contrast, and a character people genuinely want on a hoodie or sticker pack.",
        ],
      },
      {
        _type: "brandShowcaseChapterBlock",
        _key: "cluk-02-idea",
        eyebrow: "02 · THE TURNING POINT & IDEA",
        heading: "NOT JUST ANOTHER CHICKEN BRAND.",
        intro:
          "Dropping conventional fast-food red and yellow opened a much louder playground: pop-art comic bursts, acid lime meeting bubble pink and mint teal, heavy italic display type, and a cool sunglasses-wearing mascot built to travel anywhere.",
        variant: "light",
        chapters: [
          {
            code: "CORE ATTITUDE",
            subtitle: "Positioning & Personality",
            title: "BREAKING PREDICTABLE QSR CODES.",
            description:
              "Every design choice anchors back to three traits tailored for Gen Z and young creative audiences: Bold in scale, Playful in comic attitude, and Rebellious against safe fast-food templates.",
            callout: "FRIED DIFFERENT.",
            highlights: [
              "Bold — Loud contrast and unapologetic typography",
              "Playful — Illustrated comic panels and mascot charm",
              "Rebellious — Breaking category colour monotony",
            ],
            image: {
              url: "/images/cluk-fried-different.png",
              alt: "CLUK. three-panel comic campaign artwork reading It's Fried Different",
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
        eyebrow: "03 · THE CHALLENGE",
        heading: "Six real-world tests a loud brand system must pass",
        paragraphs: [
          "Playful branding only works when systematic rules keep loud pieces recognisable together rather than dissolving into noise.",
        ],
        items: [
          {
            lead: "Instant shelf contrast:",
            body: "Cut through a saturated fried-chicken category within half a second from across the street.",
          },
          {
            lead: "Playful without juvenile:",
            body: "Channel humour and sticker culture while keeping crisp compositional maturity.",
          },
          {
            lead: "Multi-format scalability:",
            body: "Translate from miniature dip seals and paper wraps up to transit posters cleanly.",
          },
          {
            lead: "Cultural desirability:",
            body: "Give young audiences merchandise and apparel graphics they would wear outside a restaurant.",
          },
          {
            lead: "Flexible modularity:",
            body: "Keep core brand DNA locked while letting campaign slogans evolve freely.",
          },
          {
            lead: "Instant recall:",
            body: "Make the sunglasses chicken mascot and heavy slanted wordmark recognisable even standalone.",
          },
        ],
      },
      {
        _type: "editorialTextBlock",
        _key: "cluk-04-approach",
        variant: "blueprint",
        eyebrow: "04 · APPROACH & THE MAKING",
        heading: "From positioning thesis to packaging and street posters",
        paragraphs: [
          "Following a structured design-thinking sequence ensured every illustration and layout earned its place in the final brand world.",
        ],
        listTitle: "Four-stage execution",
        ordered: true,
        items: [
          {
            lead: "Discovery & positioning —",
            body: "Audited QSR category tropes to stake out 'Fried Different.' as an expressive counter-position.",
          },
          {
            lead: "Visual exploration —",
            body: "Iterated halftone textures, comic panel rhythms, and high-contrast acid-lime/pink pairings.",
          },
          {
            lead: "Identity system —",
            body: "Finalised the italic CLUK. wordmark, mascot system, six-colour specification, and three-voice typography hierarchy.",
          },
          {
            lead: "Brand applications —",
            body: "Applied the kit across takeaway boxes, buckets, dip tubs, bottles, and subway out-of-home triptychs.",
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
            alt: "CLUK. brand colour palette, alternate wordmarks, mascot variations, and graphic system board",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/cluk-font-palette.png",
            alt: "CLUK. display, body, and handwritten typography specimen sheet",
            width: 1536,
            height: 1024,
          },
          {
            url: "/images/cluk-packaging.png",
            alt: "CLUK. coordinated packaging design family across chicken box, bucket, fries carton, and drink cup",
            width: 1577,
            height: 997,
          },
          {
            url: "/images/cluk-merch-bottle.png",
            alt: "CLUK. branded acid-lime insulated bottle with pop-art sticker collection",
            width: 1339,
            height: 1174,
          },
          {
            url: "/images/cluk-subway-campaign.png",
            alt: "CLUK. subway advertising campaign posters and branded streetwear hoodie",
            width: 1724,
            height: 912,
          },
          {
            url: "/images/cluk-fried-chicken-brand-identity-mascot-hero.png",
            alt: "CLUK. complete brand identity hero showing crispy chicken basket and wordmark",
            width: 1519,
            height: 1036,
          },
        ],
      },
    ],
    featured: true,
    displayOrder: 4,
    status: "published",
  },
];

export const homepageData: HomepageData = {
  heroKickerLeft: "PRODUCT DESIGNER",
  heroKickerRight: "UI/UX ARCHITECT",
  heroDisplayLines: ["DESIGN", "THAT STICKS"],
  stickyNoteTitle: "DESIGN NOTES",
  stickyNoteItems: [
    "start with real user research",
    "simplify SaaS, AI & mobile flows",
    "ship scalable design systems",
  ],
  heroArtworkCaption: "sketching user flows on paper before pixels.",
  heroArtworkImage: {
    url: "/images/hero-sketches.jpg",
    alt: "Hand-drawn UI wireframes, flow diagrams, and gouache product explorations by Satyam Sharma",
    width: 1152,
    height: 864,
  },
  philosophyHeadline:
    "MESSY FLOWS, SAAS PRODUCTS, AI TOOLS & DASHBOARDS. I DESIGN CLARITY THAT ALWAYS STICKS.",
  philosophySubNote:
    "pairing user research, interaction design, and technology—because how it works matters most.",
  waveTickerText:
    "PRODUCT DESIGN • UX RESEARCH • DESIGN SYSTEMS • PROTOTYPING • ",
  selectedWorkChip: "WHAT I DO",
  selectedWorkPrompt: "ROLL IT!",
  explorerTitle: "EXPLORE BY DISCIPLINE",
  explorerCueText: "pick a case study!",
  processChip: "HOW I WORK",
  processIntroHeadline: ["FOUR STAGES FROM", "USER INSIGHT TO SHIPPED PRODUCT."],
  processStages: [
    {
      stepNumber: "01",
      title: "RESEARCH",
      noteText: "start with real habits, never assumptions.",
      summary:
        "User interviews, usability audits, and field observation to uncover unspoken friction across workflows.",
      cardImage: {
        url: "/images/process-research.jpg",
        alt: "User research synthesis wall with affinity mapping and interview notes",
        width: 1152,
        height: 864,
      },
      secondaryImage: {
        url: "/images/hero-sketches.jpg",
        alt: "Early paper wireframes and product discovery sketches",
        width: 1152,
        height: 864,
      },
      stickerLabel: "USER RESEARCH",
      tapeVariant: "masking",
    },
    {
      stepNumber: "02",
      title: "DEFINE",
      noteText: "turn raw findings into product strategy.",
      summary:
        "Synthesising insights into information architecture, user flows, wireframes, and clear UX strategy.",
      cardImage: {
        url: "/images/studio-desk.jpg",
        alt: "Information architecture notebooks, mobile wireframe templates, and product strategy workspace",
        width: 1152,
        height: 864,
      },
      secondaryImage: {
        url: "/images/project-kaden.jpg",
        alt: "Structured information architecture for responsive web products",
        width: 1024,
        height: 1024,
      },
      stickerLabel: "PRODUCT STRATEGY",
      tapeVariant: "black",
    },
    {
      stepNumber: "03",
      title: "DESIGN",
      noteText: "typography, data clarity, and reusable systems.",
      summary:
        "Interface design across SaaS dashboards, AI workflows, data visualisation, and scalable design systems.",
      cardImage: {
        url: "/images/project-studiokit.jpg",
        alt: "Design systems component library, colour tokens, and interactive UI states",
        width: 1024,
        height: 1024,
      },
      secondaryImage: {
        url: "/images/pawpal-ui-ux-mobile-interface-overview.jpg",
        alt: "PawPal user interface design system and mobile screens",
        width: 1024,
        height: 576,
      },
      stickerLabel: "INTERFACE & SYSTEMS",
      tapeVariant: "kraft",
    },
    {
      stepNumber: "04",
      title: "BUILD",
      noteText: "ship responsive prototypes with engineers.",
      summary:
        "Interactive prototyping, usability testing, accessible React/Next.js collaboration, and launch polish.",
      cardImage: {
        url: "/images/process-prototype.jpg",
        alt: "Interactive mobile and web prototyping during usability testing",
        width: 1024,
        height: 1024,
      },
      secondaryImage: {
        url: "/images/project-booknook.jpg",
        alt: "Polished responsive product interface implementation",
        width: 1024,
        height: 1024,
      },
      stickerLabel: "PROTOTYPING & LAUNCH",
      tapeVariant: "masking",
    },
  ],
  aboutTeaserHeadline: "HELLO, I'M SATYAM SHARMA",
  aboutTeaserCopy:
    "Product Designer & UI/UX Architect focused on how a product works underneath just as much as how it feels on screen—pairing UX research, clear systems, and responsive execution.",
  aboutTeaserCtaLabel: "EXPLORE MY DESIGN BELIEFS",
  aboutTeaserImage: {
    url: "/images/about-character.jpg",
    alt: "Portrait illustration of Satyam Sharma holding UI sketchbook and tablet",
    width: 1024,
    height: 1024,
  },
  contactCtaChip: "AVAILABLE FOR PROJECTS & ROLES",
  contactCtaHeadlineLines: ["LET'S MAKE", "IT STICK!"],
  contactCtaSubCopy:
    "Hiring a Product Designer or UI/UX Specialist, or planning a SaaS, AI, mobile, or responsive web product? Let’s talk.",
  contactCtaButtonLabel: "START A CONVERSATION",
};

export const aboutPageData: AboutPageData = {
  heroDisplayLines: ["UNDERSTANDING", "PEOPLE FIRST"],
  heroSubLine: "PRODUCT DESIGNER — UI/UX ARCHITECT",
  heroHandNote: "simple tools deserve thoughtful human craft.",
  portraitImage: {
    url: "/images/about-character.jpg",
    alt: "Illustration of Satyam Sharma, Product Designer and UI/UX Designer",
  },
  deskCollageImage: {
    url: "/images/studio-desk.jpg",
    alt: "Satyam Sharma product design and UI/UX workspace",
  },
  sketchImage: {
    url: "/images/hero-sketches.jpg",
    alt: "Wireframe sketches and product architecture notebooks",
  },
  conveyorRowTop: [
    {
      index: "01",
      headline: "GENERIC TEMPLATES.",
      size: "med",
    },
    {
      image: {
        url: "/images/pawpal-ui-ux-mobile-interface-overview.jpg",
        alt: "PawPal user-centred mobile interface overview",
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
        alt: "User research workshop sticky notes and journey mapping",
        width: 1024,
        height: 1024,
      },
      size: "xl",
    },
  ],
  conveyorRowBottom: [
    {
      image: {
        url: "/images/project-scoopclub.jpg",
        alt: "Scoop Club web and brand experience interface concept",
        width: 1024,
        height: 1024,
      },
      size: "xl",
    },
    {
      index: "03",
      headline: "INTERFACES WITHOUT SOUL.",
      caption: "every interaction should earn its place.",
      size: "med",
    },
    {
      image: {
        url: "/images/project-studiokit.jpg",
        alt: "Design systems component tokens and documentation",
        width: 1024,
        height: 1024,
      },
      size: "sm",
    },
    {
      image: {
        url: "/images/project-booknook.jpg",
        alt: "Clean reading interface typography and editorial UI exploration",
        width: 1024,
        height: 1024,
      },
      size: "med",
    },
  ],
  reasonKicker: "DESIGN PHILOSOPHY",
  reasonHeadlineLines: ["WHY GREAT", "PRODUCT UX", "MATTERS."],
  reimagineStatement:
    "TO TURN COMPLEX DIGITAL WORKFLOWS INTO CLEAR, DATA-INFORMED, AND DEEPLY HUMAN PRODUCTS.",
  valueBandText: "I DON'T JUST MAKE SCREENS PRETTIER. I AIM TO BE ",
  valuePillars: [
    {
      number: "01",
      title: "CLEARER",
      description:
        "Information architecture and data visualisation that cut cognitive load at a glance.",
      bgHex: "#EFE096",
      innerBgHex: "#D47A42",
      inkHex: "#3E3314",
      iconKey: "clarity",
    },
    {
      number: "02",
      title: "RESEARCHED",
      description:
        "Grounded in user research, field interviews, and iterative usability testing.",
      bgHex: "#C7D6CC",
      innerBgHex: "#2C3A6E",
      inkHex: "#173B2A",
      iconKey: "research",
    },
    {
      number: "03",
      title: "CRAFTED",
      description:
        "Scalable design systems, tactile interaction details, and sharp typography.",
      bgHex: "#E9EBDD",
      innerBgHex: "#D47A42",
      inkHex: "#173B2A",
      iconKey: "craft",
    },
    {
      number: "04",
      title: "MORE HUMAN",
      description:
        "Accessible, user-centred products engineered for real people in real moments.",
      bgHex: "#B7D77A",
      innerBgHex: "#173B2A",
      inkHex: "#173B2A",
      iconKey: "human",
    },
  ],
  bioHeadline: "BRIDGING USER RESEARCH, DESIGN SYSTEMS, AND FRONTEND CRAFT.",
  bioParagraphs: [
    "I’m Satyam Sharma, a Product Designer and UI/UX Designer who starts by understanding real people and system bottlenecks before sketching a single screen. Across mobile apps, SaaS workflows, dashboards, AI-assisted journeys, and responsive web platforms, my focus stays constant: turn messy complexity into calm, measurable clarity.",
    "Because I also build with React, TypeScript, and modern CSS animation tools, my interaction specs and design systems account for real component states, accessibility, and engineering handoff from day one.",
  ],
  skillGroups: [
    {
      category: "Product Strategy & UX Research",
      items: [
        "User Research & Synthesis",
        "Design Thinking & Strategy",
        "Information Architecture",
        "Wireframing & User Flows",
        "Usability Testing",
        "User-Centred Design",
      ],
    },
    {
      category: "UI, SaaS & Interaction Systems",
      items: [
        "SaaS & AI Product Design",
        "Dashboard & Data Visualisation",
        "Design Systems & Tokens",
        "Responsive Web Design",
        "Interactive Prototyping",
        "Interaction & Interface Design",
      ],
    },
    {
      category: "Frontend & Visual Execution",
      items: [
        "Figma Variables & Auto Layout",
        "React, Next.js & TypeScript",
        "Tailwind CSS & Component UI",
        "GSAP Motion Choreography",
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
        "Partnering with founders and product teams on 0-to-1 UX research, SaaS & AI workflow design, scalable component systems, and production-ready interactive builds.",
    },
    {
      period: "2022 — 2024",
      role: "UI/UX Designer",
      organization: "Digital Product & Fintech Teams",
      summary:
        "Redesigned multi-step onboarding journeys, analytical dashboards, data visualisation views, and reusable component libraries across mobile and web products.",
    },
    {
      period: "2021 — 2022",
      role: "Interaction & Visual Designer",
      organization: "Brand & Digital Experiences",
      summary:
        "Created responsive brand websites, product launches, typographic systems, and expressive visual storytelling.",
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
    metaLabel: "USER-CENTRED SYSTEMS",
    summary:
      "End-to-end UX research, wireframing, interaction design, and scalable design systems for mobile apps, SaaS tools, AI-assisted workflows, and data-rich dashboards.",
    capabilities: [
      "User research & UX strategy",
      "SaaS & AI product workflows",
      "Dashboards & data visualisation",
      "Design systems & prototyping",
    ],
    floatingTags: [
      "USER RESEARCH",
      "INTERACTION DESIGN",
      "DESIGN SYSTEMS",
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
        url: "/images/pawpal-ui-ux-mobile-interface-overview.jpg",
        alt: "Product and UI/UX interface design screens from the PawPal case study",
        width: 1024,
        height: 576,
      },
      {
        url: "/images/process-research.jpg",
        alt: "UX research mapping, wireframing notes, and usability testing artifacts",
        width: 1024,
        height: 1024,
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
    metaLabel: "DESIGN TO CODE",
    summary:
      "Bridging design and engineering with responsive React, Next.js, TypeScript, and GSAP interfaces where real interaction fidelity survives production.",
    capabilities: [
      "Responsive web engineering",
      "React, Next.js & TypeScript",
      "Accessible UI architecture",
      "Interactive product builds",
    ],
    floatingTags: [
      "RESPONSIVE WEB DESIGN",
      "CREATIVE CODING",
      "FRONTEND ARCHITECTURE",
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
        alt: "Frontend React component architecture and live interactive browser preview",
        width: 1024,
        height: 1024,
      },
      {
        url: "/images/project-kaden.jpg",
        alt: "Kaden Residences responsive web interface implementation",
        width: 1024,
        height: 1024,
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
    metaLabel: "NARRATIVE PACING",
    summary:
      "Rhythmic visual editing for product walkthroughs, launch films, and brand narratives that explain complex features quickly.",
    capabilities: [
      "Product launch storytelling",
      "Demo & walkthrough cuts",
      "Promotional campaign pacing",
      "Sound & rhythm sync",
    ],
    floatingTags: [
      "VISUAL STORYTELLING",
      "PRODUCT DEMOS",
      "CAMPAIGN PACING",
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
        alt: "Multi-track video editing timeline, colour grading wheel, and storyboard cards",
        width: 1024,
        height: 1024,
      },
      {
        url: "/images/process-prototype.jpg",
        alt: "Visual storytelling studies and tactile interface prototyping",
        width: 1024,
        height: 1024,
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
    metaLabel: "DIMENSIONAL CRAFT",
    summary:
      "Tactile 3D objects, sculptural compositions, and physical product visualisations that give digital experiences material depth.",
    capabilities: [
      "Product visualisation",
      "Custom 3D objects & props",
      "Packaging mockups",
      "Material & lighting studies",
    ],
    floatingTags: [
      "PRODUCT VISUALS",
      "MATERIAL STUDIES",
      "PACKAGING RENDERS",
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
        alt: "Sculptural 3D product visualisations and studio material renders",
        width: 1024,
        height: 1024,
      },
      {
        url: "/images/project-studiokit.jpg",
        alt: "Dimensional design system tokens and lighting compositions",
        width: 1024,
        height: 1024,
      },
    ],
    exploreHref: "/work/cluk",
  },
  {
    id: "disc-motion-graphics",
    number: "05",
    title: "MOTION GRAPHICS",
    shortStickLabel: "MOTION",
    stickSubLabel: "ANIMATION",
    topHeadline: "IDEAS INTO",
    bottomHeadline: "REALITY",
    metaLabel: "PURPOSEFUL MOTION",
    summary:
      "Functional micro-interactions, UI state transitions, and motion guidelines that clarify feedback instead of slowing interfaces down.",
    capabilities: [
      "UI micro-interactions",
      "Interactive state motion",
      "Scroll choreography specs",
      "Brand motion language",
    ],
    floatingTags: [
      "INTERACTION DESIGN",
      "PROTOTYPING",
      "MOTION SYSTEMS",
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
        alt: "Motion graphics easing curves, keyframe specs, and interactive micro-animation frames",
        width: 1024,
        height: 1024,
      },
      {
        url: "/images/project-habitnest.jpg",
        alt: "Tactile state transitions and interactive motion studies",
        width: 1024,
        height: 1024,
      },
    ],
    exploreHref: "/work/pawpal",
  },
];
