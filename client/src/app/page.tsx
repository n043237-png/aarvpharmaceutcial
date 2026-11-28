import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { CompanyIntro } from '@/components/home/CompanyIntro';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { HomeFAQ } from '@/components/home/HomeFAQ';
import { ContactCTA } from '@/components/home/ContactCTA';

export default function HomePage() {
  return (
    <div className="space-y-0">
      {/* 1. Hero Section: Nature's Remedial Powers & Vision */}
      <HeroSection />

      {/* 2. Our Awesome Features: Natural, Handmade, Immunity, Overall Health, Fast Delivery, Online Availability */}
      <FeaturesSection />

      {/* 3. About AARV Ayurveda */}
      <CompanyIntro />

      {/* 4. Products: Brawny, Lauric, Cyclociz, Paralytic-Go, etc. */}
      <FeaturedProducts />

      {/* 5. FAQs: Exact Q&A from official site */}
      <HomeFAQ />

      {/* 6. Contact & Support */}
      <ContactCTA />
    </div>
  );
}
