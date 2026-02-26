import Header from "@/components/homepage/Header";
import GetInvolvedHeroSection from "@/components/get-involved/HeroSection";
import BecomeBramptonBuilderSection from "@/components/get-involved/BecomeBramptonBuilderSection";
import InvestInBramptonsFutureSection from "@/components/get-involved/InvestInBramptonsFutureSection";
import GetInTouchSection from "@/components/get-involved/GetInTouchSection";
import JoinRodAtAnUpcomingEventSection from "@/components/homepage/JoinRodAtAnUpcomingEventSection";
import SiteFooter from "@/components/shared/SiteFooter";

export default function GetInvolvedPage() {
  return (
    <main className="min-h-screen bg-[#0d3456]">
      <Header />
      <GetInvolvedHeroSection />
      <BecomeBramptonBuilderSection />
      <JoinRodAtAnUpcomingEventSection
        mobileCompact
        title={
          <>
            Meet Rod in Your <span className="text-[#d8312b]">Community</span>
          </>
        }
      />
      <InvestInBramptonsFutureSection />
      <GetInTouchSection />
      <SiteFooter />
    </main>
  );
}
