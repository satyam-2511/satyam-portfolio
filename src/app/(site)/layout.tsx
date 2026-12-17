import {
  getNavigationData,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/content";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { SiteFooter } from "@/components/footer/SiteFooter";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, navigation, projects] = await Promise.all([
    getSiteSettings(),
    getNavigationData(),
    getPublishedProjects(),
  ]);

  return (
    <SiteChrome settings={settings} navigation={navigation}>
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter
        settings={settings}
        navigation={navigation}
        projects={projects}
      />
    </SiteChrome>
  );
}
