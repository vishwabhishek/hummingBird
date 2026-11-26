export interface MegaMenuItem {
  title: string;
  description: string;
  href: string;
  icon: string;
  variant?: 'filled' | 'outlined';
}

export interface NavItem {
  label: string;
  href: string;
  megaMenu: {
    sections: {
      heading: string;
      variant: 'filled' | 'outlined';
      items: MegaMenuItem[];
    }[];
    whatsNew: {
      heading: string;
      title: string;
      description: string;
      image: string;
      ctaLabel: string;
      href: string;
    };
  };
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Platform',
    href: '/platform',
    megaMenu: {
      sections: [
        {
          heading: 'PRODUCTS',
          variant: 'filled',
          items: [
            {
              title: 'Customer Screening',
              description: 'Streamlined sanctions, PEP, and adverse media screening.',
              href: '/product/customer-screening',
              icon: 'Crosshair',
              variant: 'filled',
            },
            {
              title: 'Transaction Monitoring',
              description: 'A more powerful and flexible way to detect financial crime.',
              href: '/product/transaction-risk-monitoring',
              icon: 'Eye',
              variant: 'filled',
            },
            {
              title: 'Investigations',
              description: 'Investigate with speed and accuracy.',
              href: '/product/investigations',
              icon: 'Search',
              variant: 'filled',
            },
            {
              title: 'Regulatory Reporting',
              description: 'Automated SAR, STR, and CTR filing.',
              href: '/product/regulatory-reporting',
              icon: 'FilePlus2',
              variant: 'filled',
            },
          ],
        },
        {
          heading: 'FEATURES',
          variant: 'outlined',
          items: [
            {
              title: 'Customer Profiles',
              description: 'Get a 360 view of your customers.',
              href: '/platform/360-customer-profiles',
              icon: 'Users',
              variant: 'outlined',
            },
            {
              title: 'AI Agents',
              description: 'AI automation. Compliance grade results.',
              href: '/platform/ai',
              icon: 'Cpu',
              variant: 'outlined',
            },
            {
              title: 'Automations',
              description: 'Set-it-and-forget-it process automation.',
              href: '/platform/automations',
              icon: 'Settings',
              variant: 'outlined',
            },
            {
              title: 'Apps',
              description: 'Easily connect your favorite tools and data sources.',
              href: '/platform/apps-and-integrations',
              icon: 'LayoutGrid',
              variant: 'outlined',
            },
          ],
        },
      ],
      whatsNew: {
        heading: "WHAT'S NEW",
        title: "Introducing Hummingbird's Agent Orchestration Platform",
        description:
          'Get your AI agents and analysts working as one, in a shared workspace built for compliance.',
        image: '/assets/images/main-nav-asset-1.png',
        ctaLabel: "See what's new",
        href: '/resources/introducing-agent-orchestration-platform',
      },
    },
  },
  {
    label: 'Solutions',
    href: '/solutions',
    megaMenu: {
      sections: [
        {
          heading: 'USE CASES',
          variant: 'filled',
          items: [
            {
              title: 'Anti-Money Laundering',
              description: 'The gold standard for modern AML compliance work.',
              href: '/solution/anti-money-laundering',
              icon: 'ShieldCheck',
              variant: 'filled',
            },
            {
              title: 'Customer Due Diligence',
              description: 'Swift, streamlined, and scalable CDD programs.',
              href: '/solution/customer-due-diligence',
              icon: 'UserCheck',
              variant: 'filled',
            },
            {
              title: 'Sponsor Banks (BaaS)',
              description: 'Crystal clear oversight and fintech partner collaboration.',
              href: '/solution/baas',
              icon: 'Landmark',
              variant: 'filled',
            },
          ],
        },
        {
          heading: 'INDUSTRIES',
          variant: 'outlined',
          items: [
            {
              title: 'Banks',
              description: 'Modernize risk operations with audit-ready workflows.',
              href: '/industry/banks',
              icon: 'Building2',
              variant: 'outlined',
            },
            {
              title: 'Fintechs',
              description: 'Scale compliance effortlessly as transaction volume grows.',
              href: '/industry/fintechs',
              icon: 'Zap',
              variant: 'outlined',
            },
            {
              title: 'Crypto',
              description: 'Unify on-chain intelligence and fiat investigations.',
              href: '/industry/crypto',
              icon: 'Coins',
              variant: 'outlined',
            },
          ],
        },
      ],
      whatsNew: {
        heading: "WHAT'S NEW",
        title: 'Datos Report: Best Financial Crime RegTech Innovation',
        description:
          'See why Hummingbird was recognized for transforming financial crime compliance workflows.',
        image: '/assets/images/datos-impact-awards-report-featured-nav.jpg',
        ctaLabel: 'Get the report',
        href: '/resources/datos-impact-awards-report',
      },
    },
  },
  {
    label: 'Resources',
    href: '/resources',
    megaMenu: {
      sections: [
        {
          heading: 'RESOURCES',
          variant: 'filled',
          items: [
            {
              title: 'Resources',
              description: 'Explore our full library of compliance intelligence.',
              href: '/resources',
              icon: 'BookOpen',
              variant: 'filled',
            },
            {
              title: 'Webinars',
              description: 'Live and on-demand sessions with compliance leaders.',
              href: '/resources?category=Webinars',
              icon: 'Video',
              variant: 'filled',
            },
            {
              title: 'Customer Stories',
              description: 'How leading institutions accelerate investigations.',
              href: '/resources?category=Case+Studies',
              icon: 'MessageSquareQuote',
              variant: 'filled',
            },
            {
              title: 'Guides',
              description: 'Tactical playbooks written by former regulators.',
              href: '/resources?category=Downloads',
              icon: 'FileText',
              variant: 'filled',
            },
          ],
        },
      ],
      whatsNew: {
        heading: "WHAT'S NEW",
        title: 'Bring AI to your program',
        description:
          'Download The Field Guide to Compliance AI to learn practical frameworks for agent adoption.',
        image: '/assets/images/Field_Guide_Promo.png',
        ctaLabel: 'Check it out',
        href: '/resources/field-guide-to-compliance-ai',
      },
    },
  },
  {
    label: 'Company',
    href: '/about',
    megaMenu: {
      sections: [
        {
          heading: 'COMPANY',
          variant: 'filled',
          items: [
            {
              title: 'About',
              description: 'Our mission to fight financial crime with modern tools.',
              href: '/about',
              icon: 'Compass',
              variant: 'filled',
            },
            {
              title: 'Partners',
              description: 'Ecosystem collaborations and strategic alliances.',
              href: '/partnerships',
              icon: 'Handshake',
              variant: 'filled',
            },
            {
              title: 'Careers',
              description: 'Join our team building the future of compliance.',
              href: '/careers',
              icon: 'Briefcase',
              variant: 'filled',
            },
          ],
        },
      ],
      whatsNew: {
        heading: "WHAT'S NEW",
        title: 'Acquiring Quantimon to build monitoring for the agentic era',
        description:
          'Combining next-gen transaction monitoring directly with agentic investigation orchestration.',
        image: '/assets/images/Hummingbird-Quantimon-Acq-Nav.jpg',
        ctaLabel: 'Read more',
        href: '/resources/hummingbird-acquires-quantimon',
      },
    },
  },
];
