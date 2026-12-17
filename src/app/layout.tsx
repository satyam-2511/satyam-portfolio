import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Inter_Tight,
  Nothing_You_Could_Do,
} from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/content";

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
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.defaultSeo.metaTitle || `${settings.brandName} — Product Designer`,
      template: `%s | ${settings.brandName}`,
    },
    description: settings.defaultSeo.metaDescription,
    openGraph: {
      title: settings.defaultSeo.metaTitle || `${settings.brandName} — Product Designer`,
      description: settings.defaultSeo.metaDescription,
      type: "website",
      images: settings.defaultSeo.ogImage?.url
        ? [{ url: settings.defaultSeo.ogImage.url }]
        : [{ url: "/images/studio-desk.jpg" }],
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
