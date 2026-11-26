'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FOOTER_COLUMNS } from '@/data/content';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-black text-white pt-16 pb-10">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        {/* Top White Hummingbird Wing Logo */}
        <div className="mb-12">
          <Link href="/" aria-label="Hummingbird home">
            <Image
              src="/assets/svg/footer-logo.svg"
              alt="Hummingbird"
              width={64}
              height={54}
              className="h-12 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Main Footer Grid: Newsletter Left + 4 Columns Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          {/* Left Column: Newsletter & Social */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <h3 className="text-[19px] font-normal text-white">Join the newsletter</h3>

              {subscribed ? (
                <div className="flex items-center gap-2.5 text-sm text-[#CAE3DA] py-3">
                  <CheckCircle2 className="w-5 h-5 text-[#4C9E82]" />
                  <span>Subscribed! Watch your inbox for compliance insights.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="relative max-w-[340px]">
                  <input
                    type="email"
                    required
                    placeholder="email@website.com*"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Email address for newsletter"
                    className="w-full h-[52px] pl-5 pr-14 rounded-[12px] bg-white text-[#272727] placeholder:text-[#272727]/65 text-[14.5px] focus:outline-none focus:ring-2 focus:ring-[#4C9E82]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full border border-[#272727]/40 text-[#272727] hover:bg-[#013E4E] hover:text-white hover:border-[#013E4E] flex items-center justify-center transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-3">
              <div className="text-[16px] text-white">Follow us</div>
              <a
                href="https://www.linkedin.com/company/hummingbird-regtech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Hummingbird on LinkedIn"
                className="w-9 h-9 rounded-full bg-white text-black hover:bg-[#CAE3DA] flex items-center justify-center transition-colors font-bold text-sm"
              >
                in
              </a>
            </div>
          </div>

          {/* Right Columns: Platform, Solutions, Resources, Company */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="space-y-4">
                <h4 className="text-[18px] font-normal text-white">{col.heading}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[14.5px] text-white/75 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] text-white/70">
          <div>© Hummingbird 2026</div>
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
