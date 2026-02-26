import Header from "@/components/homepage/Header";
import HeroSection from "@/components/homepage/HeroSection";
import JoinOurMovementSection from "@/components/homepage/JoinOurMovementSection";
import ALeaderWhoListensSection from "@/components/homepage/ALeaderWhoListensSection";
import RodsVisionForOurCommunitySection from "@/components/homepage/RodsVisionForOurCommunitySection";
import InTheHeartOfOurCommunitySection from "@/components/homepage/InTheHeartOfOurCommunitySection";
import JoinRodAtAnUpcomingEventSection from "@/components/homepage/JoinRodAtAnUpcomingEventSection";
import BeAPartOfChangeSection from "@/components/homepage/BeAPartOfChangeSection";
import SiteFooter from "@/components/shared/SiteFooter";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0B2D4A]">
      <section className="w-full bg-[#0B2D4A]">
        <Header />
        <HeroSection />
        <JoinOurMovementSection />
        <ALeaderWhoListensSection />
        <RodsVisionForOurCommunitySection />
        <InTheHeartOfOurCommunitySection />
        <JoinRodAtAnUpcomingEventSection />
        <BeAPartOfChangeSection />
      </section>
      <SiteFooter />
    </main>
  );
}
