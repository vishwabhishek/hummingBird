'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { TESTIMONIALS_DATA } from '@/data/content';
import DotLottieCanvas from '@/components/animations/DotLottieCanvas';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !contentRef.current) return;

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power1.inOut' }
    );
  }, [currentIndex]);

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section className="relative py-24 lg:py-28 bg-[#F4F4F1] overflow-hidden">
      {/* Background Radial Gradient + Symmetric Corner DotLottie Squares */}
      <div
        className="absolute inset-0 pointer-events-none bg-top bg-no-repeat bg-[length:100%_auto]"
        style={{ backgroundImage: "url('/assets/svg/testimonial-gradient.svg')" }}
      >
        <DotLottieCanvas
          src="/assets/animations/square-group-09.lottie"
          className="absolute top-0 -left-[12%] sm:-left-[2%] w-[48%] sm:w-[23.4%] lg:w-[14.06%] min-w-[180px] aspect-[180/300]"
          width={202}
          height={337}
        />
        <DotLottieCanvas
          src="/assets/animations/square-group-09.lottie"
          className="absolute top-0 -right-[12%] sm:-right-[2%] w-[48%] sm:w-[23.4%] lg:w-[14.06%] min-w-[180px] aspect-[180/300] -scale-x-100"
          width={202}
          height={337}
        />
      </div>

      <div className="max-w-[920px] mx-auto px-6 sm:px-10 relative z-10 text-center">
        {/* Oversized Teal Opening Quote SVG */}
        <div className="w-[45px] h-[40px] mx-auto mb-10">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 40" fill="none">
            <path
              d="M10.2662 39.7915C5.13308 39.7915 0 35.84 0 28.2805C0 20.3774 3.42205 15.7386 9.23954 13.677C8.38403 16.4259 7.87072 19.1748 7.87072 21.7519C13.1749 19.862 19.8479 22.0955 19.8479 29.9985C19.8479 36.3554 15.057 39.7915 10.2662 39.7915ZM9.23954 13.677C11.9772 12.8179 15.2281 12.3025 18.9924 12.3025V0.791504C14.8859 2.68137 11.2928 8.00736 9.23954 13.677ZM25.1521 28.2805C25.1521 20.3774 28.5741 15.7386 34.3916 13.677C33.5361 16.4259 33.0228 19.1748 33.0228 21.7519C38.327 19.862 45 22.0955 45 29.9985C45 36.3554 40.2091 39.7915 35.4183 39.7915C30.2852 39.7915 25.1521 35.84 25.1521 28.2805ZM34.3916 13.677C37.1293 12.8179 40.3802 12.3025 44.1445 12.3025V0.791504C40.038 2.68137 36.4449 8.00736 34.3916 13.677Z"
              fill="#04433D"
            />
          </svg>
        </div>

        {/* Dynamic Testimonial Quote */}
        <div ref={contentRef} className="space-y-8">
          <p className="font-sans font-normal text-[22px] sm:text-[28px] lg:text-[31px] leading-[1.32] text-[#272727] tracking-[-0.015em] min-h-[140px] flex items-center justify-center">
            {current.quote}
          </p>

          <div className="flex flex-col items-center justify-center gap-3">
            <div className="flex items-center gap-3">
              <Image
                src={current.avatar}
                alt={current.author}
                width={38}
                height={38}
                className="w-9 h-9 rounded-full object-cover grayscale border border-black/10"
              />
              <p className="text-[15px] text-[#272727]">
                <strong className="font-semibold">{current.author}</strong>, {current.role}
              </p>
            </div>
          </div>
        </div>

        {/* Subtle Slide Selector Dots */}
        <div className="flex items-center justify-center gap-2 mt-7 mb-9">
          {TESTIMONIALS_DATA.map((item, idx) => (
            <button
              key={item.author}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`View testimonial from ${item.author}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-6 bg-[#013E4E]' : 'w-1.5 bg-[#013E4E]/25'
              }`}
            />
          ))}
        </div>

        {/* Dark Teal CTA */}
        <div>
          <Link
            href="/resources?category=Case+Studies"
            className="group inline-flex items-center gap-3 px-6 py-4 rounded-[13px] bg-[#013E4E] text-white text-[15.5px] font-medium hover:bg-[#022E2A] transition-colors"
          >
            <span>Read more case studies</span>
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
