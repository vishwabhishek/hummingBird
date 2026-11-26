'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { INTEGRATIONS_APPS } from '@/data/content';

export default function IntegrationsSection() {
  return (
    <section
      className="relative py-28 lg:py-36 bg-[#04433D] text-[#F4F4F1] overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 80% 25%, rgba(76, 158, 130, 0.35), transparent 50%), radial-gradient(circle at 15% 75%, rgba(1, 59, 78, 0.45), transparent 55%)',
      }}
    >
      {/* Background SVG Overlay */}
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-top opacity-40"
        style={{ backgroundImage: "url('/assets/svg/integrations-bg.svg')" }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="max-w-[820px] mx-auto px-6 text-center mb-12">
          <span className="block text-[16px] sm:text-[18px] text-white/85 mb-3">
            Apps &amp; Integrations
          </span>
          <h2 className="font-sans font-normal text-[38px] sm:text-[52px] lg:text-[60px] leading-[1.08] tracking-[-0.025em] text-white">
            Hundreds of integrations.
            <br />
            Infinite possibilities.
          </h2>
        </div>

        {/* Continuous App Icon Tile Marquee */}
        <div className="relative w-full overflow-hidden py-6 mb-12 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max gap-8 sm:gap-12 animate-marquee hover:paused">
            {[...INTEGRATIONS_APPS, ...INTEGRATIONS_APPS, ...INTEGRATIONS_APPS].map(
              (app, idx) => (
                <div
                  key={`${app.name}-${idx}`}
                  className="w-[82px] h-[82px] sm:w-[96px] sm:h-[96px] rounded-[24px] shadow-[0_12px_28px_rgba(0,0,0,0.22)] overflow-hidden shrink-0 transition-transform duration-300 hover:scale-105 bg-white/10"
                  title={app.name}
                >
                  <Image
                    src={app.icon}
                    alt={app.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-contain"
                  />
                </div>
              )
            )}
          </div>
        </div>

        {/* Summary & Dual CTAs */}
        <div className="max-w-[560px] mx-auto px-6 text-center space-y-8">
          <p className="text-[16px] sm:text-[18px] leading-[1.45] text-white/90">
            Hummingbird allows you to quickly and easily connect the things that matter most. Core banking systems, new data sources, favorite third-party tools – our apps ecosystem makes it all possible.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/platform/apps-and-integrations"
              className="px-6 py-3.5 rounded-[13px] bg-[#64B696] text-[#04433D] font-medium text-[15.5px] hover:bg-[#76c7a7] transition-colors"
            >
              Learn more
            </Link>
            <Link
              href="/apps"
              className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-[13px] border border-white/75 text-white font-medium text-[15.5px] hover:bg-white/10 transition-colors"
            >
              <span>Check out the apps</span>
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
    </section>
  );
}
