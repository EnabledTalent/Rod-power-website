import Header from "@/components/homepage/Header";
import ClearVisionHeroSection from "@/components/rods-vision/HeroSection";
import SaferStreetsForEveryFamilySection from "@/components/rods-vision/SaferStreetsForEveryFamilySection";
import ThrivingLocalEconomySection from "@/components/rods-vision/ThrivingLocalEconomySection";
import SustainableGrowthSection from "@/components/rods-vision/SustainableGrowthSection";
import TopPrioritySection from "@/components/rods-vision/TopPrioritySection";
import SiteFooter from "@/components/shared/SiteFooter";

export default function RodsVisionPage() {
  return (
    <main className="min-h-screen bg-[#0d3456]">
      <Header />
      <ClearVisionHeroSection />
      <SaferStreetsForEveryFamilySection />
      <ThrivingLocalEconomySection />
      <SustainableGrowthSection />
      <TopPrioritySection />
      <SiteFooter />
    </main>
  );
}
