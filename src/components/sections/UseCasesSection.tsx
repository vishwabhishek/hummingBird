'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { USE_CASES_DATA } from '@/data/content';
import DotLottieCanvas from '@/components/animations/DotLottieCanvas';

export default function UseCasesSection() {
  return (
    <section className="relative pt-24 pb-10 bg-[#F4F4F1] overflow-hidden">
      {/* Right-Edge Decorative DotLottie Geometric Pattern */}
      <div className="pointer-events-none">
        <DotLottieCanvas
          src="/assets/animations/square-group-10.lottie"
          className="absolute top-0 -right-[8%] sm:-right-[3.6%] lg:-right-[2.34%] w-[48%] sm:w-[23.4%] lg:w-[14.06%] min-w-[180px] aspect-[180/390] z-0"
          width={180}
          height={390}
        />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Header */}
        <div className="mb-14 space-y-3">
          <span className="block text-[16px] sm:text-[18px] text-[#272727]/85">
            Use cases
          </span>
          <h2 className="font-sans font-normal text-[38px] sm:text-[52px] lg:text-[60px] leading-[1.06] tracking-[-0.025em] text-[#272727]">
            Where we make an impact
          </h2>
        </div>

        {/* 3 Mint Gradient Cards with Engraved Classical Architectural Art */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pb-16">
          {USE_CASES_DATA.map((uc) => (
            <Link
              key={uc.id}
              href={uc.href}
              className="group relative rounded-[25px] overflow-hidden flex flex-col justify-between min-h-[460px] sm:min-h-[500px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(4,67,61,0.14)]"
              style={{
                background: 'linear-gradient(180deg, #E3EFEA 0%, #8FD4C8 100%)',
              }}
            >
              {/* Top Content + Arrow */}
              <div className="p-8 sm:p-9 relative z-10">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-sans font-normal text-[28px] sm:text-[32px] leading-[1.12] tracking-[-0.02em] text-[#272727]">
                    {uc.title}
                  </h3>
                  <svg
                    width="18"
                    height="14"
                    viewBox="0 0 16 12"
                    fill="none"
                    className="shrink-0 mt-2.5 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M.25 5.773h14.5M9.636.653 14.75 5.78l-5.114 5.114"
                      stroke="#272727"
                      strokeWidth="1.25"
                      strokeMiterlimit="10"
                    />
                  </svg>
                </div>

                <p className="text-[15.5px] leading-[1.4] text-[#272727]/85 max-w-[300px]">
                  {uc.description}
                </p>
              </div>

              {/* Engraved Architectural Artwork at Card Base */}
              <div className="relative w-full h-[240px] sm:h-[260px] mt-auto flex items-end justify-end overflow-hidden mix-blend-multiply pointer-events-none">
                <Image
                  src={uc.image}
                  alt={uc.title}
                  width={375}
                  height={325}
                  className="w-[88%] h-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
