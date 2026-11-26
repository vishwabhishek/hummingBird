'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SOLUTIONS_DATA } from '@/data/content';
import DotLottieCanvas from '@/components/animations/DotLottieCanvas';

export default function SolutionsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-28 bg-[#F4F4F1] overflow-hidden"
    >
      {/* Bottom Corner DotLottie Square Motifs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <DotLottieCanvas
          src="/assets/animations/square-group-04.lottie"
          className="hidden sm:block absolute bottom-0 left-0 w-[35%] lg:w-[21%] max-w-[425px] aspect-[270/60]"
          width={270}
          height={60}
        />
        <DotLottieCanvas
          src="/assets/animations/square-group-05.lottie"
          className="absolute bottom-0 right-0 w-[75%] sm:w-[51.8%] lg:w-[31%] max-w-[580px] aspect-[398/245]"
          width={398}
          height={245}
        />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Top Two-Column Intro Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-16 mb-16 lg:mb-20">
          <h2 className="font-sans font-normal text-[38px] sm:text-[52px] lg:text-[60px] leading-[1.06] tracking-[-0.025em] text-[#272727] lg:w-[44%]">
            Solutions that make a difference
          </h2>

          <p className="text-[18px] sm:text-[20px] lg:text-[22px] leading-[1.28] text-[#272727]/85 lg:w-[42%]">
            Hummingbird helps compliance teams work faster and smarter. AI-powered and integration-ready, it’s a one-stop-shop for quality investigation work, giving teams everything they need to build a dynamic compliance program.
          </p>
        </div>

        {/* 2x2 Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {SOLUTIONS_DATA.map((card, idx) => (
            <Link
              key={card.id}
              href={card.href}
              style={{ transitionDelay: `${idx * 90}ms` }}
              className={`group bg-white rounded-[25px] p-8 sm:p-10 border border-black/6 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(4,67,61,0.1)] hover:-translate-y-1 transition-all duration-700 flex flex-col justify-between ${
                revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Product Illustration */}
              <div className="h-[180px] sm:h-[210px] w-full flex items-center justify-center mb-8 overflow-hidden rounded-2xl bg-[#FAFAF8]">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={260}
                  height={260}
                  className="max-h-[165px] w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Card Title + Description */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: card.dotColor }}
                    />
                    <h3 className="font-sans font-normal text-[28px] sm:text-[32px] text-[#272727] tracking-[-0.02em]">
                      {card.title}
                    </h3>
                  </div>

                  <svg
                    width="18"
                    height="14"
                    viewBox="0 0 16 12"
                    fill="none"
                    className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                  >
                    <path
                      d="M.25 5.773h14.5M9.636.653 14.75 5.78l-5.114 5.114"
                      stroke="#272727"
                      strokeWidth="1.25"
                      strokeMiterlimit="10"
                    />
                  </svg>
                </div>

                <p className="text-[15.5px] sm:text-[16px] leading-[1.45] text-[#272727]/80">
                  {card.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
