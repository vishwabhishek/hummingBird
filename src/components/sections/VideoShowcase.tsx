'use client';

import React, { useState } from 'react';
import { Play, Pause, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section className="w-full bg-[#091C24] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto relative aspect-[16/9] max-h-[760px] w-full flex items-center justify-center overflow-hidden">
        {/* Ambient Orchestration Backdrop */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 25% 30%, rgba(76, 158, 130, 0.25), transparent 50%), radial-gradient(circle at 75% 70%, rgba(62, 38, 90, 0.4), transparent 55%)',
          }}
        />

        {/* Animated Interactive Product Canvas Showcase */}
        <div className="relative z-10 w-[90%] max-w-[1060px] rounded-[20px] bg-[#0D242E]/90 border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.45)] p-4 sm:p-8 backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#4C9E82] animate-pulse" />
              <span className="text-xs sm:text-sm font-medium text-white/90 tracking-wide">
                Hummingbird Orchestration Workspace — Live Platform Walkthrough
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause preview' : 'Play preview'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#CAE3DA]">
                  01 / Triage Agent
                </span>
                <ShieldAlert className="w-4 h-4 text-amber-300" />
              </div>
              <div className="text-sm font-medium text-white">Alert #HB-40291</div>
              <p className="text-xs text-white/65 leading-relaxed">
                Cross-referenced 14 ACH &amp; wire transfers against KYC profile and beneficial owners.
              </p>
            </div>

            <div className="rounded-xl bg-[#4C9E82]/15 border border-[#4C9E82]/40 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#CAE3DA]">
                  02 / Investigation Agent
                </span>
                <Sparkles className="w-4 h-4 text-[#CAE3DA]" />
              </div>
              <div className="text-sm font-medium text-white">Evidence Graph &amp; SAR Draft</div>
              <p className="text-xs text-white/75 leading-relaxed">
                Drafted audit-ready narrative citing linked counterparties and anomalous velocity spike.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#CAE3DA]">
                  03 / Analyst Sign-Off
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#4C9E82]" />
              </div>
              <div className="text-sm font-medium text-white">1-Click BSA E-Filing</div>
              <p className="text-xs text-white/65 leading-relaxed">
                Reviewer verified citations and dispatched FinCEN SAR filing with complete audit trail.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
