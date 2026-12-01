export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Product', href: '#showcase' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
]

export const HERO_METRICS_BY_RANGE = {
  '7D': {
    summaryLabel: 'Last 7 days',
    kpis: [
      { label: 'Activation Rate', value: '68.4%', delta: '+6.2%' },
      { label: 'Automated Playbooks', value: '14,820', delta: '+18.4%' },
      { label: 'Net Dollar Retention', value: '124%', delta: '+3.1%' },
    ],
    chartPoints: [24, 38, 34, 52, 49, 68, 82],
    chartLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    pipelineValue: '$412,900',
  },
  '30D': {
    summaryLabel: 'Last 30 days',
    kpis: [
      { label: 'Activation Rate', value: '71.9%', delta: '+9.8%' },
      { label: 'Automated Playbooks', value: '62,410', delta: '+24.1%' },
      { label: 'Net Dollar Retention', value: '129%', delta: '+4.6%' },
    ],
    chartPoints: [28, 35, 44, 41, 60, 74, 88],
    chartLabels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'Now'],
    pipelineValue: '$1,284,500',
  },
  '90D': {
    summaryLabel: 'Last 90 days',
    kpis: [
      { label: 'Activation Rate', value: '74.2%', delta: '+14.5%' },
      { label: 'Automated Playbooks', value: '189,300', delta: '+31.0%' },
      { label: 'Net Dollar Retention', value: '134%', delta: '+7.4%' },
    ],
    chartPoints: [18, 29, 39, 53, 66, 78, 94],
    chartLabels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    pipelineValue: '$3,640,200',
  },
}

export const TRUSTED_COMPANIES = [
  'Veloce',
  'Northstar',
  'Kinetix',
  'Arclight',
  'LumaCloud',
]

export const FEATURES = [
  {
    id: 'telemetry',
    icon: 'telemetry',
    tag: 'Real-time ingestion',
    title: 'Unified Product Telemetry',
    description:
      'Capture feature adoption, billing events, and session milestones in a single sub-50ms stream with zero schema headaches.',
    stat: '< 50ms latency',
  },
  {
    id: 'workflow',
    icon: 'workflow',
    tag: 'No-code automation',
    title: 'Visual Workflow Engine',
    description:
      'Trigger personalized onboarding sequences, Slack revenue alerts, and CRM syncs automatically when user behavior shifts.',
    stat: '120+ native triggers',
  },
  {
    id: 'radar',
    icon: 'radar',
    tag: 'AI forecasting',
    title: 'Predictive Health Radar',
    description:
      'Detect expansion-ready accounts and quiet churn signals weeks before renewal so customer success acts on facts, not guesswork.',
    stat: '94% signal accuracy',
  },
  {
    id: 'shield',
    icon: 'shield',
    tag: 'Enterprise ready',
    title: 'Zero-Trust Governance',
    description:
      'Built-in SAML SSO, granular workspace permissions, field-level PII masking, and immutable audit logs out of the box.',
    stat: 'SOC 2 Type II',
  },
]

export const SHOWCASE_TABS = [
  {
    id: 'analytics',
    label: 'Live Analytics',
    eyebrow: 'Product Intelligence',
    title: 'See exactly which features turn signups into loyal champions.',
    description:
      'Slice retention cohorts, funnel drop-offs, and workspace engagement without writing fragile SQL queries or waiting on data engineering.',
    bullets: [
      'Instant funnel attribution across web, mobile, and API events',
      'Automatic cohort anomalies surfaced in plain English',
      'One-click segment export to every downstream tool',
    ],
    preview: {
      header: 'Activation Funnel · Self-Serve Growth',
      badge: '+28.4% MoM',
      bars: [
        { label: 'Workspace Created', pct: 100, count: '12,480' },
        { label: 'First Integration Connected', pct: 78, count: '9,734' },
        { label: 'Team Member Invited', pct: 61, count: '7,612' },
        { label: 'Automated Playbook Live', pct: 49, count: '6,115' },
      ],
      insight:
        'Teams connecting Slack within 24h convert to annual plans 3.2× faster.',
    },
  },
  {
    id: 'automation',
    label: 'Workflow Builder',
    eyebrow: 'Revenue Orchestration',
    title: 'Automate high-touch customer moments on autopilot.',
    description:
      'Design branching playbooks that respond to real product usage—routing high-intent accounts straight to your reps while nurturing smaller teams.',
    bullets: [
      'Visual canvas with live event simulation and dry-run testing',
      'Bi-directional sync with Slack, HubSpot, Salesforce, and Linear',
      'Smart rate-limiting so customers never receive duplicate nudges',
    ],
    preview: {
      header: 'Playbook · High-Intent Expansion Routing',
      badge: 'Active · 1,420 runs',
      steps: [
        {
          kind: 'Trigger',
          title: 'Workspace hits 85% seat capacity',
          meta: 'Product Event · Real-time',
        },
        {
          kind: 'Condition',
          title: 'Plan = Growth AND Health Score ≥ 82',
          meta: 'Enriched via Stripe + Clearbit',
        },
        {
          kind: 'Action',
          title: 'Notify #revops-wins & create expansion task',
          meta: 'Slack + HubSpot · 120ms',
        },
      ],
      insight: 'Generated $184k in expansion pipeline over the past 30 days.',
    },
  },
  {
    id: 'pulse',
    label: 'Customer Pulse',
    eyebrow: 'Account Health',
    title: 'Every account’s health, billing, and context in one calm view.',
    description:
      'Give product, growth, and customer success teams a shared source of truth with AI-distilled weekly digests and actionable risk alerts.',
    bullets: [
      'Composite health scores weighted by your core retention drivers',
      'Renewal timeline with automated executive QBR briefs',
      'Instant slack-ready summaries before every customer call',
    ],
    preview: {
      header: 'Account Watchlist · Top Movers',
      badge: 'Updated 2m ago',
      accounts: [
        {
          name: 'Veloce Labs',
          plan: 'Enterprise · $48k ARR',
          score: 96,
          status: 'Expanding',
        },
        {
          name: 'Kinetix AI',
          plan: 'Growth · $18k ARR',
          score: 88,
          status: 'Healthy',
        },
        {
          name: 'Studio North',
          plan: 'Growth · $14k ARR',
          score: 54,
          status: 'Needs review',
        },
      ],
      insight: '3 accounts crossed the expansion threshold this morning.',
    },
  },
]

export const TESTIMONIALS = [
  {
    id: 'elena',
    quote:
      'Nexora replaced three separate analytics and onboarding tools for us. Within six weeks, our day-7 team activation jumped from 42% to 69%.',
    author: 'Elena Rostova',
    role: 'VP of Product, Veloce Labs',
    initials: 'ER',
    metric: '+64% activation',
  },
  {
    id: 'marcus',
    quote:
      'Our growth engineers used to spend Fridays writing brittle webhooks. Now product managers ship automated playbooks in ten minutes flat.',
    author: 'Marcus Vance',
    role: 'Co-Founder & CTO, Kinetix',
    initials: 'MV',
    metric: '12 hrs/wk saved',
  },
  {
    id: 'priya',
    quote:
      'The predictive health radar flagged two at-risk enterprise renewals a month early. Saving those accounts paid for Nexora ten times over.',
    author: 'Priya Nair',
    role: 'Head of Customer Success, Northstar',
    initials: 'PN',
    metric: '132% net retention',
  },
]

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Everything early-stage teams need to track activation and ship fast.',
    monthlyPrice: 29,
    annualPrice: 24,
    unit: '/ month',
    cta: 'Start Starter Trial',
    popular: false,
    features: [
      'Up to 100,000 monthly tracked events',
      '5 active automated workflows',
      'Core funnel & retention dashboards',
      'Slack & webhook integrations',
      'Email support within 24 hours',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    description: 'Built for scaling SaaS teams turning product usage into expansion.',
    monthlyPrice: 79,
    annualPrice: 64,
    unit: '/ month',
    cta: 'Get Started with Growth',
    popular: true,
    badge: 'Most Popular',
    features: [
      'Up to 2M monthly tracked events',
      'Unlimited visual workflows & branching',
      'AI Predictive Health Radar',
      'Two-way HubSpot, Salesforce & Linear sync',
      'Priority live chat & onboarding support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Custom scale, dedicated infrastructure, and strict security governance.',
    monthlyPrice: 199,
    annualPrice: 159,
    unit: '/ month',
    cta: 'Start Enterprise Trial',
    popular: false,
    features: [
      '10M+ events with custom data residency',
      'SAML SSO, SCIM & granular RBAC',
      'Field-level PII redaction & audit logs',
      'Dedicated Solutions Architect & SLA',
      'Custom warehouse sync (Snowflake, BigQuery)',
    ],
  },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Telemetry Stream', href: '#features' },
      { label: 'Workflow Builder', href: '#showcase' },
      { label: 'Customer Pulse', href: '#showcase' },
      { label: 'Pricing Plans', href: '#pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#showcase' },
      { label: 'API Reference', href: '#features' },
      { label: 'Customer Stories', href: '#testimonials' },
      { label: 'Security & SOC 2', href: '#features' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Nexora', href: '#top' },
      { label: 'Changelog', href: '#showcase' },
      { label: 'Careers', href: '#cta' },
      { label: 'Contact Sales', href: '#cta' },
    ],
  },
]
