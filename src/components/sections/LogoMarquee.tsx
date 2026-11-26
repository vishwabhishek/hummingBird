'use client';

import React from 'react';
import Image from 'next/image';
import { LOGO_MARQUEE_ITEMS } from '@/data/content';

export default function LogoMarquee() {
  return (
    <section
      className="w-full h-[96px] bg-[#F4F4F1] border-y border-black/10 overflow-hidden flex items-center"
      aria-label="Trusted financial institution customers"
    >
      <div className="flex w-max animate-marquee hover:paused">
        {[...LOGO_MARQUEE_ITEMS, ...LOGO_MARQUEE_ITEMS].map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="h-[96px] w-[180px] sm:w-[210px] border-r border-black/10 flex items-center justify-center px-6 shrink-0"
          >
            <Image
              src={item.logo}
              alt={item.name}
              width={130}
              height={40}
              className="max-h-[34px] w-auto object-contain opacity-85 hover:opacity-100 transition-opacity"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
