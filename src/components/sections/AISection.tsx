'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DotLottieCanvas from '@/components/animations/DotLottieCanvas';

gsap.registerPlugin(ScrollTrigger);

export default function AISection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleWrapperRef = useRef<HTMLDivElement | null>(null);
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const contentContainerRef = useRef<HTMLDivElement | null>(null);
  const [isActiveBg, setIsActiveBg] = useState(false);
  const [playMainLottie, setPlayMainLottie] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsActiveBg(true);
      setPlayMainLottie(true);
      return;
    }

    const section = sectionRef.current;
    const titleWrapper = titleWrapperRef.current;
    const contentContainer = contentContainerRef.current;
    const spans = spanRefs.current.filter(Boolean);

    if (!section || !titleWrapper || !contentContainer) return;

    const ctx = gsap.context(() => {
      // Initial GSAP states matching module_GS_Home_AI.min.js
      gsap.set(spans, { xPercent: 120 });
      gsap.set(contentContainer, { scale: 1.25, xPercent: 60, opacity: 0 });
      gsap.set(titleWrapper, { scale: 1, opacity: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          end: 'bottom-=40% bottom',
          scrub: true,
        },
      });

      tl.to(spans, {
        xPercent: 0,
        duration: 1,
        ease: 'none',
        stagger: 0.22,
      })
        .to(titleWrapper, {
          opacity: 0,
          xPercent: -10,
          filter: 'blur(20px)',
          scale: 0.85,
          duration: 1,
          ease: 'none',
          transformOrigin: 'center',
        })
        .to(
          contentContainer,
          {
            scale: 1,
            xPercent: 0,
            opacity: 1,
            duration: 1.8,
            ease: 'none',
            onComplete: () => setPlayMainLottie(true),
          },
          '-=1.2'
        );

      ScrollTrigger.create({
        trigger: section,
        start: 'top 35%',
        end: 'bottom top',
        onEnter: () => setIsActiveBg(true),
        onLeaveBack: () => setIsActiveBg(false),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative h-[260dvh] lg:h-[290dvh] transition-colors duration-500 ease-in-out ${
        isActiveBg ? 'bg-[#3E265A] text-white' : 'bg-[#F4F4F1] text-[#272727]'
      }`}
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        {/* Ambient Radial Blur Backdrop */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
            isActiveBg ? 'opacity-45' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 20% 45%, rgba(57, 133, 190, 0.38), transparent 45%), radial-gradient(circle at 68% 52%, rgba(170, 129, 183, 0.42), transparent 52%)',
          }}
        />

        {/* Corner DotLottie Geometric Square Tiles */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
            isActiveBg ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <DotLottieCanvas
            src="/assets/animations/square-group-06.lottie"
            className="absolute top-0 left-0 w-[42%] sm:w-[27.3%] lg:w-[16.38%] max-w-[330px] aspect-[210/180]"
            width={235}
            height={202}
          />
          <DotLottieCanvas
            src="/assets/animations/square-group-05.lottie"
            className="absolute bottom-0 right-0 w-[68%] sm:w-[51.8%] lg:w-[31.09%] max-w-[580px] aspect-[398/245]"
            width={447}
            height={275}
          />
          <DotLottieCanvas
            src="/assets/animations/square-group-08.lottie"
            className="hidden sm:block absolute bottom-0 -left-[2%] w-[27.3%] lg:w-[16.38%] max-w-[330px] aspect-[210/120]"
            width={235}
            height={134}
          />
        </div>

        {/* Phase 1: Kinetic Scrubbing Headline */}
        <div
          ref={titleWrapperRef}
          className="absolute inset-x-0 px-6 sm:px-14 lg:px-24 text-left pointer-events-none z-[4]"
        >
          <div className="font-sans font-normal text-[12vw] sm:text-[10vw] lg:text-[7vw] leading-[1.08] tracking-[-0.03em] whitespace-nowrap">
            <span
              ref={(el) => {
                spanRefs.current[0] = el;
              }}
              className="block"
            >
              The future of
            </span>
            <span
              ref={(el) => {
                spanRefs.current[1] = el;
              }}
              className="block"
            >
              compliance
            </span>
            <span
              ref={(el) => {
                spanRefs.current[2] = el;
              }}
              className="block"
            >
              works here.
            </span>
          </div>
        </div>

        {/* Phase 2: AI Experience Lottie + Hummingbird AI Narrative */}
        <div
          ref={contentContainerRef}
          className="relative z-[5] max-w-[1200px] mx-auto px-6 sm:px-10 pt-16 w-full flex flex-col lg:flex-row items-center gap-10 lg:gap-16"
        >
          {/* Left: Centerpiece AI Experience DotLottie */}
          <div className="w-[75%] max-w-[460px] lg:w-[48%] aspect-square relative flex items-center justify-center shrink-0">
            <DotLottieCanvas
              src="/assets/animations/AI_Experience_Lottie_v09.lottie"
              className="w-full h-full"
              autoplay={true}
              loop={true}
              playing={playMainLottie}
              width={762}
              height={762}
            />
          </div>

          {/* Right: Editorial Copy & Green CTA */}
          <div className="w-full lg:w-[52%] text-left space-y-5">
            <span className="block text-[14px] sm:text-[15px] font-medium text-white/80">
              Hummingbird AI
            </span>

            <h2 className="font-sans font-normal text-white text-[34px] sm:text-[48px] lg:text-[56px] leading-[1.08] tracking-[-0.025em]">
              Scale your team’s capacity with the AI that does more for{' '}
              <span className="font-invert font-normal">everyone</span>
            </h2>

            <p className="text-[16px] sm:text-[18px] leading-[1.4] text-white/85 max-w-[540px]">
              Hummingbird is an orchestration platform that gives your analysts and AI agents a shared place to work together. It automates routine work, moves cases between agents and your team, and keeps every decision defensible. Because the future of compliance isn&apos;t just efficient – it&apos;s intelligent.
            </p>

            <div className="pt-2">
              <Link
                href="/platform/ai"
                className="group inline-flex items-center gap-3 px-6 py-4 rounded-[13px] bg-[#4C9E82] text-white text-[16px] font-medium hover:bg-[#3f8a70] transition-colors shadow-sm"
              >
                <span>Learn more</span>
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
        </div>
      </div>
    </section>
  );
}
