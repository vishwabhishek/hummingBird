'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Crosshair,
  Eye,
  Search,
  FilePlus2,
  Users,
  Cpu,
  Settings,
  LayoutGrid,
  ShieldCheck,
  UserCheck,
  Landmark,
  Building2,
  Zap,
  Coins,
  BookOpen,
  Video,
  MessageSquareQuote,
  FileText,
  Compass,
  Handshake,
  Briefcase,
  ArrowRight,
} from 'lucide-react';
import type { NavItem } from '@/data/navigation';

const ICON_MAP: Record<string, React.ElementType> = {
  Crosshair,
  Eye,
  Search,
  FilePlus2,
  Users,
  Cpu,
  Settings,
  LayoutGrid,
  ShieldCheck,
  UserCheck,
  Landmark,
  Building2,
  Zap,
  Coins,
  BookOpen,
  Video,
  MessageSquareQuote,
  FileText,
  Compass,
  Handshake,
  Briefcase,
};

interface MegaMenuProps {
  isOpen: boolean;
  megaMenu: NavItem['megaMenu'];
  onClose: () => void;
}

export default function MegaMenu({ isOpen, megaMenu, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="pt-3">
      <div className="w-full bg-[#F7F7F5] rounded-[22px] shadow-[0_24px_60px_rgba(0,0,0,0.14)] border border-black/6 overflow-hidden grid grid-cols-12">
        {/* Left Navigation Panel */}
        <div className="col-span-8 p-8 space-y-8">
          {megaMenu.sections.map((section) => (
            <div key={section.heading} className="space-y-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#272727]/70">
                {section.heading}
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                {section.items.map((item) => {
                  const IconComponent = ICON_MAP[item.icon] || Crosshair;
                  const isFilled = item.variant === 'filled';

                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-start gap-3.5 rounded-xl p-1.5 -m-1.5 hover:bg-black/[0.03] transition-colors"
                    >
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105 ${
                          isFilled
                            ? 'bg-[#3C8D73] text-white'
                            : 'bg-transparent border border-[#272727]/35 text-[#272727]'
                        }`}
                      >
                        <IconComponent className="w-4 h-4 stroke-[1.75]" />
                      </div>
                      <div>
                        <div className="text-[15px] font-medium text-[#272727] group-hover:text-[#013E4E] transition-colors leading-snug">
                          {item.title}
                        </div>
                        <p className="text-[12.5px] text-[#272727]/65 leading-[1.35] mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right Sage-Green WHAT'S NEW Panel */}
        <div className="col-span-4 bg-[#CEE4DC] p-7 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#272727]/75 mb-4">
              {megaMenu.whatsNew.heading}
            </div>

            <div className="relative aspect-[16/10] w-full rounded-[12px] overflow-hidden mb-5 shadow-sm bg-[#013B4E]">
              <Image
                src={megaMenu.whatsNew.image}
                alt={megaMenu.whatsNew.title}
                fill
                className="object-cover"
              />
            </div>

            <h4 className="text-[17px] font-medium text-[#272727] leading-[1.25] mb-2.5">
              {megaMenu.whatsNew.title}
            </h4>
            <p className="text-[13px] text-[#272727]/75 leading-[1.4]">
              {megaMenu.whatsNew.description}
            </p>
          </div>

          <div className="pt-5">
            <Link
              href={megaMenu.whatsNew.href}
              onClick={onClose}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[11px] bg-[#013E4E] text-white text-[13.5px] font-medium hover:bg-[#022E2A] transition-colors group"
            >
              <span>{megaMenu.whatsNew.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
