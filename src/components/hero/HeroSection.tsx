'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import DotLottieCanvas from '@/components/animations/DotLottieCanvas';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const statueRef = useRef<HTMLImageElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from([titleRef.current, subtitleRef.current, ctaRef.current], {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Replicates VanillaTilt (max: 5 deg) on the hero classical engraved statue
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!statueRef.current || window.innerWidth < 992) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    statueRef.current.style.transform = `perspective(1000px) rotateX(${(-relY * 5).toFixed(2)}deg) rotateY(${(relX * 5).toFixed(2)}deg)`;
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100dvh] w-full overflow-hidden pb-16 lg:pb-20 bg-[#F4F4F1]"
    >
      {/* Pastel Mesh Background */}
      <div
        className="absolute inset-0 z-[1] opacity-75 bg-cover bg-center bg-no-repeat hidden lg:block"
        style={{ backgroundImage: "url('/assets/images/home-hero-bg.webp')", backgroundSize: '100% 100%' }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[1] opacity-75 bg-cover bg-center bg-no-repeat lg:hidden"
        style={{ backgroundImage: "url('/assets/images/home-hero-bg-mobile.webp')" }}
        aria-hidden="true"
      />

      {/* Corner DotLottie Animated Geometric Square Patterns */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <DotLottieCanvas
          src="/assets/animations/square-group-01.lottie"
          className="absolute top-0 right-0 w-[180px] sm:w-[14.0625%] aspect-[180/240]"
          width={180}
          height={240}
        />
        <DotLottieCanvas
          src="/assets/animations/Square_Group_02_v2.lottie"
          className="hidden sm:block absolute bottom-0 left-0 w-[350px] lg:w-[30.47%] aspect-[390/120]"
          width={390}
          height={120}
        />
      </div>

      {/* Classical Engraved Bust Illustration (mix-blend-mode: multiply) */}
      <div className="relative lg:absolute lg:inset-0 z-[3] flex justify-center lg:justify-start lg:pl-[48vw] pt-[105px] lg:pt-[15vh] pointer-events-none mix-blend-multiply">
        <div className="w-[72%] max-w-[360px] lg:w-auto lg:max-w-none">
          <Image
            ref={statueRef}
            src="/assets/images/1-hero-3.webp"
            alt="Classical engraved sculpture representing clarity and trust"
            width={888}
            height={1036}
            priority
            className="w-full h-auto lg:h-[88vh] lg:w-auto object-contain opacity-75 transition-transform duration-300 ease-out"
          />
        </div>
      </div>

      {/* Hero Editorial Text & CTAs */}
      <div className="relative z-[4] w-full lg:w-[64%] pt-6 lg:pt-[20vh] px-6 sm:px-10 lg:pl-[8vw] lg:pr-0 text-center lg:text-left">
        <h1
          ref={titleRef}
          className="font-sans font-normal text-[#272727] text-[13vw] sm:text-[10vw] lg:text-[8.8vw] leading-[0.94] tracking-[-0.03em] mb-7 sm:mb-8"
        >
          AI-powered
          <br />
          compliance
        </h1>

        <p
          ref={subtitleRef}
          className="text-[18px] sm:text-[20px] lg:text-[clamp(20px,1.72vw,25px)] leading-[1.24] text-[#272727] font-normal mb-8 max-w-[440px] mx-auto lg:mx-0"
        >
          Orchestrate the work of AI agents and analysts in a shared workspace built for compliance.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3"
        >
          <Link
            href="/demo"
            className="inline-flex items-center justify-center rounded-[13px] bg-[#013E4E] text-white text-[14.5px] sm:text-[17px] font-medium px-4 sm:px-6 py-3.5 sm:py-4 hover:bg-[#022E2A] transition-colors shadow-sm"
          >
            Talk to an expert
          </Link>

          <Link
            href="/resources/field-guide-to-compliance-ai"
            className="group inline-flex items-center justify-center gap-2.5 sm:gap-4 rounded-[13px] border border-[#272727] text-[#272727] text-[14.5px] sm:text-[17px] font-medium px-4 sm:px-6 py-3.5 sm:py-4 hover:bg-[#272727]/5 transition-colors"
          >
            <span>Get our AI guide</span>
            <svg
              width="16"
              height="12"
              viewBox="0 0 16 12"
              fill="none"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              <path
                d="M.25 5.773h14.5M9.636.653 14.75 5.78l-5.114 5.114"
                stroke="#272727"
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
