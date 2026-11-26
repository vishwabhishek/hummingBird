import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

const ROUTE_CONTENT: Record<
  string,
  { eyebrow: string; title: string; subtitle: string; bullets: string[] }
> = {
  'product/customer-screening': {
    eyebrow: 'PLATFORM • PRODUCT',
    title: 'Customer Screening',
    subtitle:
      'Screen customers and disposition alerts more intelligently across sanctions, PEP, and adverse media watchlists.',
    bullets: [
      'Customizable fuzzy matching thresholds to eliminate noise',
      'Continuous automated rescreening on profile or watchlist updates',
      'Direct integration with third-party identity and screening providers',
    ],
  },
  'product/transaction-risk-monitoring': {
    eyebrow: 'PLATFORM • PRODUCT',
    title: 'Transaction Monitoring',
    subtitle:
      'A powerful suite of monitoring capabilities running directly on top of your data warehouse.',
    bullets: [
      'Flexible rule creation with real-time historical backtesting',
      'Cross-channel behavioral velocity and anomaly detection',
      'Seamless handoff from triggered alerts to case investigations',
    ],
  },
  'product/investigations': {
    eyebrow: 'PLATFORM • PRODUCT',
    title: 'Investigations',
    subtitle:
      'For investigators, by investigators. Purpose-built compliance case management with 10x review speed.',
    bullets: [
      'Unified case canvas bringing together KYC, transactions, and entity links',
      'Configurable triage checklists and multi-stage QA review trails',
      'Collaborative investigator notes and defensible decision logs',
    ],
  },
  'product/regulatory-reporting': {
    eyebrow: 'PLATFORM • PRODUCT',
    title: 'Regulatory Reporting',
    subtitle:
      'Patented automated SAR, STR, and CTR electronic filing for domestic and global FIUs.',
    bullets: [
      'Direct electronic submission to FinCEN BSA E-Filing and FINTRAC',
      'AI-assisted narrative drafting with pre-linked case evidence',
      'Complete audit trail from draft to BSA Officer sign-off and receipt',
    ],
  },
  'platform/ai': {
    eyebrow: 'PLATFORM • INTELLIGENCE',
    title: 'Hummingbird AI Agents',
    subtitle:
      'Orchestrate AI agents and human analysts in a shared workspace with compliance-grade auditability.',
    bullets: [
      'Autonomous triage, alert deduplication, and EDD document synthesis',
      'Strict citation grounding to verified case records',
      'Human-in-the-loop approval checkpoints for every regulatory action',
    ],
  },
  'platform/360-customer-profiles': {
    eyebrow: 'PLATFORM • INTELLIGENCE',
    title: '360° Customer Profiles',
    subtitle:
      'Unify identity attributes, beneficial owners, historical alerts, and linked counterparties in one view.',
    bullets: [
      'Interactive entity relationship and wallet graphs',
      'Full chronological history of prior cases and SAR filings',
      'Instant context without switching across fragmented tabs',
    ],
  },
  'platform/automations': {
    eyebrow: 'PLATFORM • INTELLIGENCE',
    title: 'No-Code Automations',
    subtitle:
      'Set triggers, conditions, and automated actions with pinpoint precision and 100% audit accuracy.',
    bullets: [
      'Automated alert routing, escalation, and SLA enforcement',
      'Zero-code conditional logic tailored to your compliance policies',
      'Immutable execution logs for regulatory examiners',
    ],
  },
  'platform/apps-and-integrations': {
    eyebrow: 'PLATFORM • ECOSYSTEM',
    title: 'Apps & Integrations',
    subtitle:
      'Connect your core banking systems, data providers, and third-party tools in one click.',
    bullets: [
      'Pre-built connectors for Chainalysis, Salesforce, Plaid, Reuters, and more',
      'Flexible REST APIs and webhooks for custom warehouse syncs',
      'Centralized data enrichment inside every investigation',
    ],
  },
  'solution/anti-money-laundering': {
    eyebrow: 'SOLUTIONS • USE CASE',
    title: 'Anti-Money Laundering (AML)',
    subtitle:
      'See why Hummingbird is considered the gold standard for modern AML compliance operations.',
    bullets: [
      'End-to-end orchestration from alert ingestion to SAR filing',
      'Reduce false-positive investigation time by up to 70%',
      'Built for BSA Officers, AML investigators, and auditors',
    ],
  },
  'solution/customer-due-diligence': {
    eyebrow: 'SOLUTIONS • USE CASE',
    title: 'Customer Due Diligence (CDD)',
    subtitle:
      'Swift, streamlined, and scalable KYC/CDD/EDD workflows that fuel safe business growth.',
    bullets: [
      'Automated periodic review schedules and trigger-based refreshes',
      'Structured beneficial ownership and risk scoring',
      'Complete documentation trails for high-risk onboarding',
    ],
  },
  'solution/baas': {
    eyebrow: 'SOLUTIONS • USE CASE',
    title: 'Banking as a Service (BaaS)',
    subtitle:
      'Crystal clear oversight and shared workflows built for sponsor banks and their fintech partners.',
    bullets: [
      'Multi-tenant workspace with granular partner visibility',
      'Standardized cross-program SAR filing and escalation SLAs',
      'Real-time risk telemetry across every sponsored program',
    ],
  },
};

export function generateStaticParams() {
  const paths = [
    'about',
    'apps',
    'careers',
    'contact',
    'diversity',
    'industry/banks',
    'industry/crypto',
    'industry/fintechs',
    'industry/government',
    'partnerships',
    'platform',
    'platform/360-customer-profiles',
    'platform/ai',
    'platform/apps-and-integrations',
    'platform/automations',
    'privacy',
    'product/customer-screening',
    'product/investigations',
    'product/regulatory-reporting',
    'product/transaction-risk-monitoring',
    'resources',
    'resources/datos-impact-awards-report',
    'resources/field-guide-to-compliance-ai',
    'resources/hummingbird-acquires-quantimon',
    'resources/introducing-agent-orchestration-platform',
    'security',
    'solution/anti-money-laundering',
    'solution/baas',
    'solution/customer-due-diligence',
    'solutions',
    'take-tour',
    'trust',
  ];
  return paths.map((p) => ({ slug: p.split('/') }));
}

export default function DynamicPage({
  params,
}: {
  params: { slug: string[] };
}) {
  const { slug } = params;
  const pathKey = slug.join('/');
  const entry = ROUTE_CONTENT[pathKey] || {
    eyebrow: 'HUMMINGBIRD PLATFORM',
    title: slug[slug.length - 1]
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase()),
    subtitle:
      'Unified risk and compliance operations built to orchestrate AI agents and compliance investigators in one defensible workspace.',
    bullets: [
      'Centralized investigation canvas with 360-degree customer context',
      'Automated no-code rules and AI-assisted SAR/STR filing',
      'Enterprise-grade audit trails and SOC 2 Type II security',
    ],
  };

  return (
    <div className="min-h-screen bg-[#F4F4F1] pt-36 pb-24 px-6 sm:px-10">
      <div className="max-w-[960px] mx-auto space-y-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#013E4E] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Hummingbird home</span>
        </Link>

        <div className="bg-white rounded-[25px] p-8 sm:p-14 border border-black/8 shadow-[0_14px_40px_rgba(0,0,0,0.04)] space-y-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#CEE4DC] text-[#013E4E] text-xs font-semibold uppercase tracking-wider">
            {entry.eyebrow}
          </span>

          <h1 className="font-sans font-normal text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-[-0.025em] text-[#272727]">
            {entry.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#272727]/80 leading-relaxed max-w-2xl">
            {entry.subtitle}
          </p>

          <div className="space-y-3 pt-4 border-t border-black/8">
            {entry.bullets.map((b) => (
              <div key={b} className="flex items-start gap-3 text-[15.5px] text-[#272727]">
                <CheckCircle2 className="w-5 h-5 text-[#4C9E82] shrink-0 mt-0.5" />
                <span>{b}</span>
              </div>
            ))}
          </div>

          <div className="pt-6 flex flex-wrap gap-3">
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[13px] bg-[#013E4E] text-white text-[15.5px] font-medium hover:bg-[#022E2A] transition-colors"
            >
              <span>Schedule a demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3.5 rounded-[13px] border border-[#272727]/40 text-[#272727] text-[15.5px] font-medium hover:bg-black/5 transition-colors"
            >
              Explore homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
