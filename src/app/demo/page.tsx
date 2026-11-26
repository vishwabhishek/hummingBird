'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    interest: 'Full Compliance Suite',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F4F1] pt-36 pb-24 px-6 sm:px-10">
      <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Editorial Info */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#CEE4DC] text-[#013E4E] text-xs font-semibold uppercase tracking-wider">
            Schedule a Live Demo
          </span>

          <h1 className="font-sans font-normal text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-[-0.025em] text-[#272727]">
            See Hummingbird in action
          </h1>

          <p className="text-lg text-[#272727]/80 leading-relaxed">
            Discover how compliance leaders at Paxos, Grasshopper Bank, and BHG Financial orchestrate AI agents and human investigators to resolve alerts 10x faster.
          </p>

          <div className="space-y-3 pt-4">
            {[
              'Tailored walkthrough of Screening, Monitoring & SAR E-Filing',
              'Live demonstration of AI Agent triage and narrative synthesis',
              'Security & SOC 2 Type II compliance architecture review',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 text-[15px] text-[#272727]">
                <CheckCircle2 className="w-5 h-5 text-[#4C9E82] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link href="/" className="text-sm font-medium text-[#013E4E] hover:underline">
              ← Back to homepage
            </Link>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-6 bg-white rounded-[25px] p-8 sm:p-10 border border-black/8 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#CEE4DC] text-[#013E4E] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-medium text-[#272727]">Demo request received</h2>
              <p className="text-sm text-[#272727]/75 max-w-sm mx-auto">
                Thank you, {formData.firstName || 'there'}. A Hummingbird solutions specialist will reach out to{' '}
                <strong>{formData.email}</strong> shortly.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[13px] bg-[#013E4E] text-white text-sm font-medium mt-4"
              >
                Return to Home
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#272727]/70 mb-1.5">First Name*</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full px-4 py-3 rounded-[11px] border border-black/15 text-sm focus:outline-none focus:border-[#013E4E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#272727]/70 mb-1.5">Last Name*</label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full px-4 py-3 rounded-[11px] border border-black/15 text-sm focus:outline-none focus:border-[#013E4E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#272727]/70 mb-1.5">Work Email*</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-[11px] border border-black/15 text-sm focus:outline-none focus:border-[#013E4E]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#272727]/70 mb-1.5">Company*</label>
                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 rounded-[11px] border border-black/15 text-sm focus:outline-none focus:border-[#013E4E]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#272727]/70 mb-1.5">Primary Focus</label>
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full px-4 py-3 rounded-[11px] border border-black/15 text-sm bg-white focus:outline-none focus:border-[#013E4E]"
                >
                  <option>Full Compliance Suite</option>
                  <option>AI Agents &amp; Orchestration</option>
                  <option>AML Investigations &amp; SAR E-Filing</option>
                  <option>Customer Screening &amp; CDD</option>
                  <option>Transaction Monitoring</option>
                  <option>BaaS / Sponsor Bank Oversight</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-[13px] bg-[#013E4E] text-white font-medium text-[15.5px] hover:bg-[#022E2A] transition-colors flex items-center justify-center gap-2 mt-2"
              >
                <span>Talk to an expert</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
