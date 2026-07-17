/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import MarqueeSection from "./components/MarqueeSection";
import PortfolioSection from "./components/PortfolioSection";
import PremiumServicesSection from "./components/PremiumServicesSection";
import PricingSection from "./components/PricingSection";
import TestimonialSection from "./components/TestimonialSection";
import ArchiveSection from "./components/ArchiveSection";
import ContactsCtaSection from "./components/ContactsCtaSection";
import GlobalImpressionsSection from "./components/GlobalImpressionsSection";
import ArticlesSection from "./components/ArticlesSection";
import FaqSection from "./components/FaqSection";
import ContactsSection from "./components/ContactsSection";

export default function App() {
  return (
    <main className="w-full bg-[#0a0a0a] min-h-screen select-none">
      {/* Hero Section */}
      <HeroSection />

      {/* About Us Section */}
      <AboutSection />

      {/* Infinite Marquee Section */}
      <MarqueeSection />

      {/* Stacking Sticky Portfolio Section */}
      <PortfolioSection />

      {/* Premium Services Section */}
      <PremiumServicesSection />

      {/* Pricing Section */}
      <PricingSection />

      {/* Testimonial Section */}
      <TestimonialSection />

      {/* Archive Grid List */}
      <ArchiveSection />

      {/* Video backdrop Contacts Cta */}
      <ContactsCtaSection />

      {/* Stats Bento Grid Row */}
      <GlobalImpressionsSection />

      {/* Articles Row Grid */}
      <ArticlesSection />

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Footer contacts Section */}
      <ContactsSection />
    </main>
  );
}

