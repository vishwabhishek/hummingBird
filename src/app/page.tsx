'use client';

import React from 'react';
import HeroSection from '@/components/hero/HeroSection';
import LogoMarquee from '@/components/sections/LogoMarquee';
import VideoShowcase from '@/components/sections/VideoShowcase';
import AISection from '@/components/sections/AISection';
import SolutionsSection from '@/components/sections/SolutionsSection';
import WorkflowsSection from '@/components/sections/WorkflowsSection';
import IntegrationsSection from '@/components/sections/IntegrationsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import UseCasesSection from '@/components/sections/UseCasesSection';
import CTABanner from '@/components/sections/CTABanner';

export default function HomePage() {
  return (
    <div className="w-full">
      {/* 1. Hero Section (Pastel mesh + classical engraved bust + floating CTAs) */}
      <HeroSection />

      {/* 2. Customer Logo Marquee (Grid-bordered horizontal marquee) */}
      <LogoMarquee />

      {/* 3. Product Demo Showcase Video */}
      <VideoShowcase />

      {/* 4. Hummingbird AI (Plum #3E265A sticky GSAP ScrollTrigger scrub section) */}
      <AISection />

      {/* 5. Solutions Grid (Screening, Monitoring, Investigations, Reporting) */}
      <SolutionsSection />

      {/* 6. Workflows (Deep Ocean Teal #013B4E 5-tab DotLottie showcase) */}
      <WorkflowsSection />

      {/* 7. Apps & Integrations Showcase (Emerald #04433D app tile marquee) */}
      <IntegrationsSection />

      {/* 8. Rotating Customer Testimonials (6 client quotes + radial background) */}
      <TestimonialsSection />

      {/* 9. Use Cases (3 mint-gradient cards with engraved architecture) */}
      <UseCasesSection />

      {/* 10. Bottom Conversion CTA (Get in touch + engraved pointing hand) */}
      <CTABanner />
    </div>
  );
}
