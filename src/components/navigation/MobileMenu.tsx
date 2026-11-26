'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { NAV_ITEMS } from '@/data/navigation';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  if (!isOpen) return null;

  const activeCategory = NAV_ITEMS.find((item) => item.label === selectedLabel);

  return (
    <div className="fixed inset-0 z-40 lg:hidden bg-[#F4F4F1] pt-24 pb-8 px-6 flex flex-col overflow-y-auto">
      {!activeCategory ? (
        <div className="space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setSelectedLabel(item.label)}
              className="w-full flex items-center justify-between py-3.5 text-[16px] font-medium text-[#272727] border-b border-black/8"
            >
              <span>{item.label}</span>
              <ChevronRight className="w-4 h-4 text-[#272727]/60" />
            </button>
          ))}

          <div className="pt-6 flex flex-col items-start gap-3">
            <Link
              href="/take-tour"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#013E4E]/70 text-[#013E4E] text-[14px] font-medium"
            >
              Take a tour
            </Link>
            <Link
              href="/demo"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-[#013E4E] text-white text-[14px] font-medium"
            >
              Talk to an expert
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => setSelectedLabel(null)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#013E4E]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <h3 className="text-xl font-medium text-[#272727]">{activeCategory.label}</h3>

          {activeCategory.megaMenu.sections.map((section) => (
            <div key={section.heading} className="space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#272727]/60">
                {section.heading}
              </div>
              <div className="space-y-2">
                {section.items.map((sub) => (
                  <Link
                    key={sub.title}
                    href={sub.href}
                    onClick={onClose}
                    className="block p-3 rounded-xl bg-white border border-black/6"
                  >
                    <div className="text-sm font-medium text-[#272727]">{sub.title}</div>
                    <div className="text-xs text-[#272727]/65 mt-0.5">{sub.description}</div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
