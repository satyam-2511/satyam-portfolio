import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Inter_Tight,
  Nothing_You_Could_Do,
} from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/content";
import { getSiteUrl } from "@/lib/seo";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const nothingYouCouldDo = Nothing_You_Could_Do({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-nothing-you-could-do",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();
  const defaultTitle =
    settings.defaultSeo.metaTitle ||
    "Satyam Sharma — Product Designer & UI/UX Designer Portfolio";
  const defaultDescription =
    settings.defaultSeo.metaDescription ||
    "Portfolio of Satyam Sharma, a Product Designer and UI/UX Architect focused on user research, interaction design, design systems, and thoughtful digital products.";
  const ogImageUrl = settings.defaultSeo.ogImage?.url || "/images/studio-desk.jpg";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: defaultTitle,
      template: "%s | Satyam Sharma — Product Designer",
    },
    description: defaultDescription,
    keywords: settings.defaultSeo.keywords,
    authors: [{ name: "Satyam Sharma", url: siteUrl }],
    creator: "Satyam Sharma",
    publisher: "Satyam Sharma",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: defaultTitle,
      description: defaultDescription,
      url: "/",
      siteName: "Satyam Sharma Portfolio",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1152,
          height: 864,
          alt: "Satyam Sharma Product Design Studio Desk and Wireframes",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: defaultDescription,
      images: [ogImageUrl],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${interTight.variable} ${nothingYouCouldDo.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
