import type { Metadata } from "next";
import { APP_CONFIG } from "@/config/app";
import HeroSection from "@/components/home/HeroSection";
import FeaturedSalons from "@/components/home/FeaturedSalons";
import HowItWorks from "@/components/home/HowItWorks";
import PopularServices from "@/components/home/PopularServices";
import CityLinks from "@/components/home/CityLinks";
import Testimonials from "@/components/home/Testimonials";
import BenefitsSection from "@/components/home/BenefitsSection";

export const metadata: Metadata = {
  title: `${APP_CONFIG.name} — Online Kuaför Randevusu`,
  description: APP_CONFIG.description,
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturedSalons />
      <HowItWorks />
      <PopularServices />
      <CityLinks />
      <BenefitsSection />
      <Testimonials />
    </div>
  );
}
