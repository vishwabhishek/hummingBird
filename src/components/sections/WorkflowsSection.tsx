'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { WORKFLOWS_TABS } from '@/data/content';
import DotLottieCanvas from '@/components/animations/DotLottieCanvas';

export default function WorkflowsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTab = WORKFLOWS_TABS[activeIndex];

  const handleLottieComplete = () => {
    setActiveIndex((prev) => (prev + 1) % WORKFLOWS_TABS.length);
  };

  return (
    <section className="relative min-h-[100dvh] bg-[#013B4E] text-[#F4F4F1] py-24 lg:py-28 flex items-center justify-center overflow-hidden">
      {/* Subtle Radial Texture + Corner DotLottie Patterns */}
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-center opacity-50"
        style={{ backgroundImage: "url('/assets/svg/workflow-bg.svg')" }}
      />
      <div className="absolute inset-0 pointer-events-none">
        <DotLottieCanvas
          src="/assets/animations/square-group-06.lottie"
          className="absolute top-0 left-0 w-[48%] sm:w-[27.3%] lg:w-[16.38%] max-w-[330px] aspect-[210/180]"
          width={210}
          height={180}
        />
        <DotLottieCanvas
          src="/assets/animations/square-group-07.lottie"
          className="hidden sm:block absolute top-0 right-0 w-[23.4%] lg:w-[14.06%] max-w-[282px] aspect-[180/210]"
          width={180}
          height={210}
        />
        <DotLottieCanvas
          src="/assets/animations/square-group-08.lottie"
          className="absolute bottom-0 -left-[10%] sm:-left-[2%] w-[56%] sm:w-[27.3%] lg:w-[16.38%] max-w-[330px] aspect-[210/120]"
          width={210}
          height={120}
        />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 w-full relative z-10">
        {/* Centered Header */}
        <div className="text-center mb-12 lg:mb-16 space-y-3">
          <h2 className="text-[16px] sm:text-[18px] font-normal text-white/85">
            Why compliance teams love Hummingbird
          </h2>
          <h3 className="hidden lg:block font-sans font-normal text-[44px] xl:text-[56px] leading-[1.1] tracking-[-0.025em] text-white transition-all duration-300">
            {currentTab.headline}
          </h3>
        </div>

        {/* Desktop 3-Column Interactive Tab Layout */}
        <div className="hidden lg:grid grid-cols-12 gap-10 items-center">
          {/* Left Vertical Tab Selector */}
          <div className="col-span-3 space-y-1" role="tablist" aria-label="Workflow benefits">
            {WORKFLOWS_TABS.map((tab, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left pl-5 py-3 text-[18px] transition-all duration-200 border-l-2 ${
                    isSelected
                      ? 'border-white text-white font-medium'
                      : 'border-transparent text-white/35 hover:text-white/75 font-normal'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Center Live DotLottie Workflow Mockup */}
          <div className="col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[420px] aspect-square relative">
              <DotLottieCanvas
                key={currentTab.id}
                src={currentTab.lottieSrc}
                className="w-full h-full"
                autoplay={true}
                loop={false}
                onComplete={handleLottieComplete}
                width={460}
                height={460}
              />
            </div>
          </div>

          {/* Right Narrative & CTA */}
          <div className="col-span-4 space-y-5 text-left" role="tabpanel">
            <p className="text-[16px] leading-[1.5] text-white/85">
              {currentTab.description}
            </p>
            <p className="text-[16px] leading-[1.45] text-white font-medium">
              {currentTab.closingLine}
            </p>
            <div className="pt-3">
              <Link
                href={currentTab.href}
                className="group inline-flex items-center gap-4 px-6 py-3.5 rounded-[13px] border border-white/70 text-white text-[15.5px] font-medium hover:bg-white/10 transition-colors"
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

        {/* Mobile & Tablet Stacked Panels */}
        <div className="lg:hidden space-y-14">
          {WORKFLOWS_TABS.map((tab) => (
            <div key={tab.id} className="space-y-6 text-center">
              <h3 className="text-[30px] sm:text-[36px] font-normal text-white leading-tight">
                {tab.headline}
              </h3>
              <div className="max-w-[340px] mx-auto aspect-square">
                <DotLottieCanvas
                  src={tab.lottieSrc}
                  className="w-full h-full"
                  autoplay={true}
                  loop={true}
                  width={340}
                  height={340}
                />
              </div>
              <p className="text-[15.5px] leading-[1.5] text-white/85 max-w-md mx-auto">
                {tab.description}
              </p>
              <p className="text-[15.5px] font-medium text-white max-w-md mx-auto">
                {tab.closingLine}
              </p>
              <Link
                href={tab.href}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-[13px] border border-white/70 text-white text-[15px] font-medium"
              >
                <span>Learn more →</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
