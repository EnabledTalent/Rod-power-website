import Header from "@/components/homepage/Header";
import AboutUsHeroSection from "@/components/about-us/HeroSection";
import JourneyOfServiceSection from "@/components/about-us/JourneyOfServiceSection";
import ServiceCalloutSection from "@/components/about-us/ServiceCalloutSection";
import MoreThanATitleSection from "@/components/about-us/MoreThanATitleSection";
import GuidedByFamilySection from "@/components/about-us/GuidedByFamilySection";
import PersonalMessageSection from "@/components/about-us/PersonalMessageSection";
import SiteFooter from "@/components/shared/SiteFooter";

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <AboutUsHeroSection />
      <JourneyOfServiceSection />
      <ServiceCalloutSection />
      <MoreThanATitleSection />
      <GuidedByFamilySection />
      <PersonalMessageSection />
      <SiteFooter />
    </main>
  );
}
