'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { NAV_ITEMS } from '@/data/navigation';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentNavItem = NAV_ITEMS.find((item) => item.label === activeMenu);

  return (
    <>
      <header
        className="fixed top-5 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="max-w-[1060px] mx-auto relative pointer-events-auto">
          {/* Floating Frosted Pill Bar */}
          <div
            className={`w-full rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-300 border ${
              isScrolled
                ? 'bg-white/85 backdrop-blur-lg shadow-[0_10px_35px_rgba(0,0,0,0.1)] border-black/8'
                : 'bg-white/75 backdrop-blur-md shadow-[0_6px_28px_rgba(0,0,0,0.08)] border-white/60'
            }`}
          >
            {/* Brand Logo + Wordmark */}
            <Link
              href="/"
              className="flex items-center group focus:outline-none shrink-0"
              onClick={() => setActiveMenu(null)}
            >
              <Image
                src="/assets/svg/group-3465839.svg"
                alt="Hummingbird"
                width={147}
                height={23}
                className="h-[23px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            {/* Desktop Center Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const isOpen = activeMenu === item.label;
                return (
                  <div
                    key={item.label}
                    onMouseEnter={() => setActiveMenu(item.label)}
                    className="py-1"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setActiveMenu(isOpen ? null : item.label)}
                      className={`px-3.5 py-1.5 rounded-full text-[14px] font-medium transition-colors duration-200 flex items-center gap-1.5 ${
                        isOpen
                          ? 'bg-[#D8ECE5] text-[#013E4E]'
                          : 'text-[#272727] hover:bg-black/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg
                        className={`w-3 h-3 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#013E4E]' : 'text-[#272727]/70'
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                  </div>
                );
              })}
            </nav>

            {/* Desktop Right Action Pills */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <Link
                href="/take-tour"
                className="px-4 py-2 rounded-full border border-[#013E4E]/60 text-[#013E4E] text-[13.5px] font-medium hover:bg-[#013E4E]/5 transition-colors"
              >
                Take a tour
              </Link>
              <Link
                href="/demo"
                className="px-4 py-2 rounded-full bg-[#013E4E] text-white text-[13.5px] font-medium hover:bg-[#022E2A] transition-colors shadow-sm"
              >
                Talk to an expert
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 rounded-full text-[#272727] hover:bg-black/5 transition-colors focus:outline-none"
              aria-label={mobileMenuOpen ? 'Close main navigation' : 'Open main navigation'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mega Menu Dropdown Container */}
          {currentNavItem && (
            <MegaMenu
              isOpen={Boolean(currentNavItem)}
              megaMenu={currentNavItem.megaMenu}
              onClose={() => setActiveMenu(null)}
            />
          )}
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
