'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import DotLottieCanvas from '@/components/animations/DotLottieCanvas';

export default function CTABanner() {
  return (
    <section
      id="contact"
      className="relative py-32 sm:py-40 bg-[#F4F4F1] overflow-hidden flex items-center justify-center"
    >
      {/* Background Radial Gradient */}
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/svg/get-in-touch-gradient.svg')" }}
      />

      {/* Corner DotLottie Geometric Patterns */}
      <div className="absolute inset-0 pointer-events-none">
        <DotLottieCanvas
          src="/assets/animations/square-group-13.lottie"
          className="absolute bottom-0 left-0 w-[35%] lg:w-[15%] aspect-[180/180]"
          width={180}
          height={180}
        />
        <DotLottieCanvas
          src="/assets/animations/square-group-14.lottie"
          className="absolute bottom-0 right-0 w-[40%] lg:w-[20%] aspect-[240/180]"
          width={240}
          height={180}
        />
      </div>

      {/* Engraved Classical Pointing Hand Entering from Top-Left */}
      <div className="hidden sm:block absolute -top-6 -left-10 lg:left-0 w-[320px] md:w-[400px] lg:w-[460px] pointer-events-none mix-blend-multiply z-[2]">
        <Image
          src="/assets/images/cta-hand.webp"
          alt="Classical engraved pointing hand"
          width={540}
          height={420}
          className="w-full h-auto object-contain opacity-90"
        />
      </div>

      {/* Centered Editorial Copy & CTA */}
      <div className="relative z-10 max-w-[680px] mx-auto px-6 text-center space-y-6">
        <h2 className="font-sans font-normal text-[44px] sm:text-[60px] lg:text-[68px] leading-[1.05] tracking-[-0.03em] text-[#272727]">
          Get in touch
        </h2>

        <p className="text-[18px] sm:text-[21px] leading-[1.35] text-[#272727]/85 max-w-[360px] mx-auto">
          Better tools. Better outcomes.
          <br />
          Better compliance.
        </p>

        <div className="pt-2">
          <Link
            href="/demo"
            className="group inline-flex items-center gap-3 px-7 py-4 rounded-[13px] bg-[#013E4E] text-white text-[16px] font-medium hover:bg-[#022E2A] transition-colors shadow-sm"
          >
            <span>Schedule a demo</span>
            <svg
              width="16"
              height="12"
              viewBox="0 0 16 12"
              fill="none"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              <path
                d="M.25 5.773h14.5M9.636.653 14.75 5.78l-5.114 5.114"
                stroke="#FFFFFF"
                strokeWidth="1.25"
                strokeMiterlimit="10"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
