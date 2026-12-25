import { CommunitySection } from "./_components/landing/community-section";
import { CtaSection } from "./_components/landing/cta-section";
import { Hero } from "./_components/landing/hero";
import { ModuleGrid } from "./_components/landing/module-grid";
import { RoleShowcase } from "./_components/landing/role-showcase";
import { SiteFooter } from "./_components/landing/site-footer";
import { SiteHeader } from "./_components/landing/site-header";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <ModuleGrid />
        <RoleShowcase />
        <CommunitySection />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
