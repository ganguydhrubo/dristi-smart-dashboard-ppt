import type { PitchSlide } from '../types/pitchDeck';

export const HERO_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/dristi_studio_hero_1796198141305.jpg`;
export const EXPLODED_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/dristi_exploded_view_1796198140733.jpg`;
export const LIFESTYLE_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/dristi_desk_lifestyle_1796198143122.jpg`;

export const INITIAL_PITCH_SLIDES: PitchSlide[] = [
  {
    id: 'slide-01',
    number: 1,
    layout: 'cover',
    kicker: 'Investor Pitch Deck · Built in India',
    title: 'Dristi — See What Your AI Is Doing.',
    subtitle:
      "India's AI-powered, always-on E-Ink smart dashboard — giving autonomous AI agents a calm, dedicated physical interface on your desk.",
    epistemicNote: 'Pre-Seed Product Concept & Functional Software Prototype',
    bullets: [
      {
        id: 's1-b1',
        label: 'Category',
        detail: 'Dedicated Physical Interface for the AI Agent Era',
      },
      {
        id: 's1-b2',
        label: 'Display',
        detail: '7.5″ Monochrome 800×480 Paper-Like E-Ink',
      },
      {
        id: 's1-b3',
        label: 'Autonomy Target',
        detail: '6–8 Months Battery Life (Target Spec)',
      },
    ],
    calloutTitle: 'Core Thesis',
    calloutText:
      'AI agents work continuously in the background; humans still have to open laptops to know what happened. Dristi closes the ambient visibility gap.',
    speakerNotes:
      'Open with the core shift: software used to wait for our clicks. Now AI agents run overnight across tools, yet we still unlock laptops just to see status. Dristi is a calm, dedicated physical window into your AI-powered work and life.',
    imageUrl: HERO_IMAGE,
    imageAlt: 'Dristi 7.5-inch matte off-white E-Ink smart display on brushed aluminum desk stand',
  },
  {
    id: 'slide-02',
    number: 2,
    layout: 'problem',
    kicker: '01 · The Problem',
    title: 'AI Agents Work 24/7. Visibility Still Demands a Laptop.',
    subtitle:
      'As autonomous workflows multiply across tools, users face growing oversight friction — constantly opening tabs and notifications just to verify agent progress.',
    epistemicNote: 'Core User Workflow Problem',
    bullets: [
      {
        id: 's2-b1',
        label: 'Fragmented Agent Activity',
        detail: 'Research, sales, content, and analytics agents run across disconnected web apps and APIs.',
      },
      {
        id: 's2-b2',
        label: 'Active-Screen Bottleneck',
        detail: 'Laptops and phones demand active unlock cycles and pull users into distracting feeds.',
      },
      {
        id: 's2-b3',
        label: 'Zero Ambient Oversight',
        detail: 'No quiet, dedicated surface exists to glance at what ran, succeeded, or needs human approval.',
      },
    ],
    calloutTitle: 'Overnight Founder Scenario',
    calloutText:
      'A business owner runs 5 AI agents overnight: Lead Research, Investor Report, Content Queue, Sales Analytics, and Support Triage. Checking status at 8 AM should take a 2-second glance — not 5 open browser tabs.',
    speakerNotes:
      'Walk through the relatable 5-agent founder scenario. Emphasize that autonomy without ambient visibility creates anxiety or constant tab-switching.',
    imageUrl: LIFESTYLE_IMAGE,
    imageAlt: 'Founder desk with closed laptop beside an always-on Dristi E-Ink display showing overnight AI workflow summary',
  },
  {
    id: 'slide-03',
    number: 3,
    layout: 'solution',
    kicker: '02 · The Product',
    title: 'A Dedicated, Paper-Like Window Into Your AI-Powered World.',
    subtitle:
      'Dristi combines minimalist E-Ink industrial design with an extensible AI agent & executive dashboard OS that stays glanceable 24/7.',
    epistemicNote: 'Product Pillars — Battery Spec Marked as Validation Target',
    bullets: [
      {
        id: 's3-b1',
        label: 'Always-On E-Ink Display',
        detail: 'Zero-glare, paper-like monochrome screen visible in daylight without backlit eye strain or continuous power draw.',
      },
      {
        id: 's3-b2',
        label: 'AI Agent Monitoring',
        detail: 'Live view of Queued, Running, Completed, and Escalated agent workflows with concise E-Ink output digests.',
      },
      {
        id: 's3-b3',
        label: 'Personal & Business Dashboards',
        detail: 'Unified widgets for calendar, priority tasks, GTM metrics, markets, weather, and daily habits.',
      },
      {
        id: 's3-b4',
        label: 'Always Available Desk Presence',
        detail: 'Sits cleanly on a desk or wall — informative even when your laptop is closed.',
      },
      {
        id: 's3-b5',
        label: '6–8 Month Battery Target',
        detail: 'Target specification via deep-sleep MCU + server-rendered E-Ink frames; requires hardware validation.',
        tag: 'Target Spec',
      },
      {
        id: 's3-b6',
        label: 'Open & Extensible Platform',
        detail: 'Webhook, REST API, and custom widget architecture built to connect with modern AI agent frameworks.',
      },
    ],
    speakerNotes:
      'Be explicit with hardware investors: 6–8 months battery life is a target engineering specification contingent on refresh interval and hardware validation, not yet a mass-production claim.',
    imageUrl: HERO_IMAGE,
    imageAlt: 'Dristi minimalist off-white ceramic E-Ink desk display',
  },
  {
    id: 'slide-04',
    number: 4,
    layout: 'hardware',
    kicker: '03 · Industrial Design & Architecture',
    title: 'Engineered for Ultra-Low Power, High Legibility, and Tactile Restraint.',
    subtitle:
      'A modular 6-layer hardware architecture inspired by quiet desk instruments — pairing commodity E-Paper optics with deep-sleep wireless compute.',
    epistemicNote: 'Target Hardware Architecture · Validation Pending in Phase 2',
    bullets: [
      {
        id: 's4-b1',
        label: '7.5″ Monochrome E-Paper Panel',
        detail: '800 × 480 resolution; bistable pixels retain image with zero power between refreshes.',
        tag: 'Target Spec',
      },
      {
        id: 's4-b2',
        label: 'Matte Ceramic-Finish Enclosure',
        detail: 'Rounded off-white bezel with subtle Indian tricolour mark and tactile top refresh/mode buttons.',
      },
      {
        id: 's4-b3',
        label: 'Deep-Sleep Wi-Fi Controller PCB',
        detail: 'Ultra-low-power MCU wakes on schedule or webhook trigger to pull compressed 1-bit/grayscale frames.',
      },
      {
        id: 's4-b4',
        label: 'High-Density LiPo & Aluminum Stand',
        detail: 'Target 6–8 month charge cycle at standard polling intervals; weighted brushed stand + wall mount.',
        tag: 'To Validate',
      },
    ],
    calloutTitle: 'Power-First System Design',
    calloutText:
      'Heavy AI summarization and widget rendering happen in the cloud — keeping the on-device bill of materials lean and maximizing battery longevity.',
    speakerNotes:
      'Use the exploded-view render to show hardware investors we understand BOM discipline: offloading AI & rendering to cloud reduces MCU cost, thermal complexity, and battery drain.',
    imageUrl: EXPLODED_IMAGE,
    imageAlt: 'Isometric exploded hardware view showing E-Paper screen, ceramic bezel, PCB, LiPo battery, rear housing, and aluminum stand',
  },
  {
    id: 'slide-05',
    number: 5,
    layout: 'live-demo',
    kicker: '04 · Functional Software Prototype',
    title: 'Live Interactive E-Ink OS — Working Today.',
    subtitle:
      'Before committing capital to hardware tooling, we built a functional 800×480 E-Ink OS prototype covering all six daily executive & AI agent workflows.',
    epistemicNote: 'Working Software Prototype · Interactive Below',
    bullets: [
      {
        id: 's5-b1',
        label: '6 Working E-Ink Workspaces',
        detail: 'Main Dashboard, Productivity Tasks, Business / GTM, AI Agents, Personal / Life, and Custom Widgets.',
      },
      {
        id: 's5-b2',
        label: 'Real Agent Lifecycle UX',
        detail: 'Visualizes Queued → Running → Completed agent states with scannable monochrome briefings.',
      },
      {
        id: 's5-b3',
        label: 'Authentic E-Paper Ergonomics',
        detail: 'High-contrast typography, tabular figures, waveform refresh transitions, and customizable widget grids.',
      },
    ],
    calloutTitle: 'Live Demo Ready',
    calloutText:
      'Switch directly to the Live Device view in the top bar anytime during Q&A to interact with all six screens at native 800×480 scale.',
    speakerNotes:
      'Show investors this is not vaporware. The live E-Ink preview on this slide updates dynamically, and clicking Live Device opens the full interactive desk unit.',
  },
  {
    id: 'slide-06',
    number: 6,
    layout: 'why-now',
    kicker: '05 · Why Now?',
    title: 'Autonomous Agents Are Creating an Emerging Physical Interface Category.',
    subtitle:
      'Every major computing paradigm shifts how humans glance at information. As software moves from passive tools to autonomous agents, ambient oversight becomes essential.',
    epistemicNote: 'Emerging Market Thesis — Early Category Formation',
    bullets: [
      {
        id: 's6-b1',
        label: '2000s–2010s · App & Tab Era',
        detail: 'Humans manually opened SaaS dashboards on laptops to read data and trigger every action.',
      },
      {
        id: 's6-b2',
        label: '2010s–2024 · Mobile Notification Era',
        detail: 'Smartphones delivered constant pings — optimizing for attention capture, not calm executive oversight.',
      },
      {
        id: 's6-b3',
        label: '2025+ · The AI Agent Era',
        detail: 'Multi-agent workflows execute continuously in the background; users need trust, status, and calm control without screen fatigue.',
      },
    ],
    calloutTitle: 'Honest Category Framing',
    calloutText:
      'Dedicated AI-agent desk hardware is an emerging opportunity, not yet a proven mass category. Early community adoption of E-Ink desk displays signals rising demand for calm, non-distracting ambient screens.',
    speakerNotes:
      'Position Why Now with intellectual honesty: do not claim the category is already proven. Frame it as the convergence of maturing E-Paper supply chains and exploding multi-agent software adoption.',
  },
  {
    id: 'slide-07',
    number: 7,
    layout: 'market',
    kicker: '06 · Market Opportunity',
    title: 'Two Rapidly Growing Markets Converging — Transparently Sized.',
    subtitle:
      'We separate third-party verified research from Dristi’s bottom-up addressable assumptions so investors can evaluate every driver independently.',
    epistemicNote: 'Verified Research Separated From Dristi Estimation Framework',
    bullets: [
      {
        id: 's7-b1',
        label: 'TAM Context · Verified Industry Data',
        detail: 'AI Agents market: ~$7.6B–$7.8B (2025) → ~$50.3B–$52.6B (2030), ~46% CAGR. E-Paper displays: ~$3.0B–$6.0B (2025), double-digit growth.',
        tag: 'Verified Data',
      },
      {
        id: 's7-b2',
        label: 'SAM Framework · Estimated Opportunity',
        detail: 'Knowledge workers, developers, founders & SMB teams globally (and in India) actively running multi-tool AI automation workflows.',
        tag: 'Est. Framework',
      },
      {
        id: 's7-b3',
        label: 'SOM Formula · Dristi Assumptions',
        detail: 'Initial obtainable market = (Active AI Builder & Founder Communities) × (Hardware Conversion Rate) × (Hardware ASP + Pro Attach Rate).',
        tag: 'To Validate',
      },
    ],
    calloutTitle: 'Assumptions Requiring Phase-1 Validation',
    calloutText:
      'Actual conversion from software prototype waitlist to paid hardware pre-order, acceptable India vs. Global ASP elasticity, and 12-month SaaS attach rate.',
    citation:
      'Verified Sources: MarketsandMarkets AI Agents Report (2025–2030); Grand View Research AI Agents Market Analysis (2025); Maximize Market Research & Dimension Market Research E-Paper Display Reports (2025).',
    speakerNotes:
      'Investors respect founders who refuse to fabricate fake "$4.2B SOM" numbers. Show verified third-party macro data on the left and our transparent bottom-up SOM formula on the right.',
  },
  {
    id: 'slide-08',
    number: 8,
    layout: 'competition',
    kicker: '07 · Competitive Landscape',
    title: 'Purpose-Built for Agentic Workflows — Not Generic Notifications.',
    subtitle:
      'Existing devices optimize for either passive home media, backlit multitasking, or general widgets. Dristi focuses squarely on calm AI agent & business oversight.',
    epistemicNote: 'Factual Benchmarks · No Unverified Exclusivity Claims',
    bullets: [
      {
        id: 's8-b1',
        label: 'vs. TRMNL (7.5″ E-Ink, ~$130–$150 USD)',
        detail: 'TRMNL proves open-source E-Ink desk demand (2–6 mo battery, free/self-hosted plugins). Dristi differentiates with native AI-agent lifecycle UX, India-led engineering, and INR-accessible tiers.',
      },
      {
        id: 's8-b2',
        label: 'vs. Smart Displays & Tablets',
        detail: 'Backlit LCD/OLED screens (Echo, iPad) require wall power, emit blue light, and trigger app/notification distractions.',
      },
      {
        id: 's8-b3',
        label: 'vs. Laptop & Web Agent Consoles',
        detail: 'Rich for deep debugging, but invisible the moment your laptop lid closes — forcing constant manual check-ins.',
      },
    ],
    calloutTitle: 'Proposed Differentiation',
    calloutText:
      'AI-agent-native status & alert architecture + calm paper-like desk ergonomics + India-first R&D & pricing accessibility.',
    citation: 'TRMNL product specs & retail pricing sourced from usetrmnl.com & SparkFun listings (2025).',
    speakerNotes:
      'Acknowledge TRMNL respectfully — they validated that developers love monochrome E-Ink desk displays. Explain clearly how Dristi builds specifically for the emerging AI-agent monitoring workflow and Indian/global prosumer pricing.',
  },
  {
    id: 'slide-09',
    number: 9,
    layout: 'customers',
    kicker: '08 · Target Customers',
    title: 'Beachhead Wedge: AI-Native Founders & Agent Builders.',
    subtitle:
      'We prioritize early segments experiencing acute multi-agent visibility pain today — and demonstrating clear willingness to pay for productivity hardware.',
    epistemicNote: 'Prioritized Beachhead Strategy',
    bullets: [
      {
        id: 's9-b1',
        label: 'Primary Wedge · Developers & AI Agent Builders',
        detail: 'Already deploying CrewAI, n8n, LangGraph, and custom cron agents; high technical fluency, immediate API integration value, vocal community advocates.',
        tag: 'Start Here',
      },
      {
        id: 's9-b2',
        label: 'Co-Primary · Startup Founders & Solo Operators',
        detail: 'Juggle GTM metrics, investor tasks, and automated outreach pipelines daily; high value placed on distraction-free desk focus.',
        tag: 'High WTP',
      },
      {
        id: 's9-b3',
        label: 'Secondary · Automation-Led SMB Owners & Freelancers',
        detail: 'Need one-glance revenue, leads, and task health without living inside complex BI suites.',
      },
      {
        id: 's9-b4',
        label: 'Expansion · Ops & Engineering Teams',
        detail: 'Wall-mounted or desk-fleet displays tracking shared deployments, support queues, and sales pipelines.',
      },
    ],
    calloutTitle: 'Why Builders & Founders First?',
    calloutText:
      'They feel the multi-agent monitoring gap acutely today, tolerate early hardware iterations, contribute open widgets, and organically spread the product across their teams.',
    speakerNotes:
      'Explain the wedge logic: builders create the integrations and community credibility; founders bring willingness to pay and B2B team expansion.',
  },
  {
    id: 'slide-10',
    number: 10,
    layout: 'business-model',
    kicker: '09 · Business Model & Proposed Pricing',
    title: 'Hardware Acquisition Wedge Paired With Recurring Agent SaaS.',
    subtitle:
      'Hardware creates daily physical lock-in on the user’s desk; optional cloud intelligence, live agent connectors, and team orchestration unlock recurring margin.',
    epistemicNote: 'Proposed Pricing Structure — Requires Customer Validation',
    bullets: [
      {
        id: 's10-b1',
        label: 'Core Hardware · One-Time Purchase',
        detail: 'Proposed ₹7,999–₹9,999 (India) / $119–$139 (Global). Includes essential free widgets (clock, calendar, weather, basic webhooks).',
        tag: 'Proposed',
      },
      {
        id: 's10-b2',
        label: 'Dristi Pro · Optional AI & Agent Tier',
        detail: 'Proposed ₹399–₹699/mo ($6–$10/mo). Multi-agent status streams, AI morning digest synthesis, fast refresh triggers, and custom API connectors.',
        tag: 'Proposed',
      },
      {
        id: 's10-b3',
        label: 'Team & Enterprise · Fleet Management',
        detail: 'Proposed ₹1,499+/seat/mo ($19+/mo) or volume hardware + SaaS bundles. Shared GTM boards, SSO, central device provisioning, and SLA alerts.',
        tag: 'Proposed',
      },
    ],
    calloutTitle: 'Recurring Revenue Flywheel',
    calloutText:
      'Keep basic personal dashboards genuinely useful subscription-free to remove hardware purchase friction — monetize high-value AI summarization, live agent orchestration, and B2B team fleets.',
    speakerNotes:
      'Hardware buyers hate forced paywalls for basic clocks. Emphasize that basic widgets remain free, while recurring SaaS monetizes genuine cloud AI compute, agent integrations, and team features. All prices are proposed targets requiring willingness-to-pay tests.',
  },
  {
    id: 'slide-11',
    number: 11,
    layout: 'roadmap',
    kicker: '10 · Product & Hardware Roadmap',
    title: 'Five Disciplined Phases — Validating Demand Before Tooling.',
    subtitle:
      'Every phase is gated by measurable technical and commercial milestones to de-risk hardware capital.',
    epistemicNote: 'Milestone-Gated Execution Plan',
    bullets: [
      {
        id: 's11-b1',
        label: 'Phase 1 · Software Prototype & Validation',
        detail: 'Live 800×480 web simulator, agent webhook schema, 100+ founder/builder interviews & waitlist demand test.',
        tag: 'Active Now',
      },
      {
        id: 's11-b2',
        label: 'Phase 2 · Hardware EVT Prototype',
        detail: '7.5″ E-Paper driver board, deep-sleep Wi-Fi MCU firmware, empirical battery drain benchmarking toward 6–8 mo target.',
      },
      {
        id: 's11-b3',
        label: 'Phase 3 · AI Agent Ecosystem',
        detail: 'Native connectors for n8n, LangGraph, CrewAI, Slack, Linear, HubSpot, plus open custom widget SDK.',
      },
      {
        id: 's11-b4',
        label: 'Phase 4 · DFM, Compliance & Pilot Batch',
        detail: 'Enclosure tooling, BIS/FCC/CE certification planning, small-batch pilot run (200–500 units) with early adopters.',
      },
      {
        id: 's11-b5',
        label: 'Phase 5 · Commercial Launch & B2B',
        detail: 'D2C fulfillment in India & global hubs, B2B team fleet dashboard, and next-gen display form factors.',
      },
    ],
    speakerNotes:
      'Highlight capital discipline: Phase 1 proves software UX and willingness to pay before a single rupee goes into injection molding.',
  },
  {
    id: 'slide-12',
    number: 12,
    layout: 'gtm',
    kicker: '11 · Go-To-Market Strategy',
    title: 'Community-Led Validation First. Pre-Orders Before Scale Manufacturing.',
    subtitle:
      'A capital-efficient hardware GTM engine leveraging India’s dense AI developer hubs and high-signal visual product storytelling.',
    epistemicNote: 'Demand-First Launch Playbook',
    bullets: [
      {
        id: 's12-b1',
        label: '1. AI Builder & Founder Seeding',
        detail: 'Launch open web simulator & agent webhook plugins across Bengaluru/India AI meetups, GitHub, X, and Product Hunt.',
      },
      {
        id: 's12-b2',
        label: '2. High-Craft Demo Storytelling',
        detail: 'Short-form desk videos contrasting calm E-Ink agent briefings against noisy multi-tab laptop workflows.',
      },
      {
        id: 's12-b3',
        label: '3. Paid Pre-Order / Crowdfunding Gate',
        detail: 'Collect refundable deposits or crowdfunding pre-orders to validate real conversion & fund initial pilot inventory.',
      },
      {
        id: 's12-b4',
        label: '4. D2C & B2B Startup Partnerships',
        detail: 'Direct online storefront plus bulk desk packs for AI-first startups, accelerators, and developer studios.',
      },
    ],
    calloutTitle: 'Pre-Manufacturing Validation Gate',
    calloutText:
      'We only commit to mass production tooling after hitting concrete paid pre-order and software retention thresholds — eliminating blind inventory risk.',
    speakerNotes:
      'Show investors how we de-risk the hardest part of hardware startups: proving paid demand via interactive software + deposit-backed pre-orders prior to MOQ commitments.',
  },
  {
    id: 'slide-13',
    number: 13,
    layout: 'financials',
    kicker: '12 · Financial Model & Funding Strategy',
    title: 'Illustrative Unit Economics & Milestone-Sized Capital Plan.',
    subtitle:
      'Rather than quoting unvalidated projections, we present a transparent cost-and-margin framework showing exactly what supplier quotes and pilot tests must confirm.',
    epistemicNote: 'Illustrative Scenarios Only — Pending BOM Quotes & Pilot Validation',
    bullets: [
      {
        id: 's13-b1',
        label: 'Hardware Economics (Illustrative Target)',
        detail: 'Target landed BOM + assembly at 45%–55% of ASP → 40%–50% target hardware gross margin at pilot/early-scale volume (to validate via Shenzhen/India EMS RFQs).',
        tag: 'Illustrative',
      },
      {
        id: 's13-b2',
        label: 'Recurring Software Upside (Illustrative)',
        detail: 'Assuming 20%–35% Pro attach rate on active devices, high-margin SaaS (~75%–85% GM) lifts blended 24-month customer LTV materially.',
        tag: 'Illustrative',
      },
      {
        id: 's13-b3',
        label: 'Recommended Funding Strategy',
        detail: 'Raise a milestone-sized Pre-Seed round calculated directly from: (12–15 mo core engineering burn) + (EVT/DVT prototypes & enclosure tooling) + (certifications & pilot batch working capital).',
        tag: 'Recommendation',
      },
    ],
    calloutTitle: 'Proposed Use of Funds Split (Illustrative)',
    calloutText:
      '45% Hardware R&D, EVT/DVT & Battery Validation · 25% AI Agent OS & Cloud Integrations · 15% Compliance, Tooling & Pilot Batch · 15% Community GTM & Operations.',
    speakerNotes:
      'Investors appreciate transparency on hardware finance. Explain that exact seed sizing should follow initial EMS BOM quotes and tooling bids, sized strictly to reach Phase 4 pilot delivery and paid pre-order validation.',
  },
  {
    id: 'slide-14',
    number: 14,
    layout: 'vision',
    kicker: '13 · The Vision',
    title: 'Dristi — See What Your AI Is Doing.',
    subtitle:
      'Today, people interact with software through screens. Tomorrow, people will work alongside intelligent agents. Dristi gives those agents a calm, permanent physical presence in everyday life.',
    epistemicNote: 'Closing Investment Thesis',
    bullets: [
      {
        id: 's14-b1',
        label: 'Informed',
        detail: 'Know what every agent accomplished at a single glance — even with your laptop closed.',
      },
      {
        id: 's14-b2',
        label: 'Connected',
        detail: 'Bridge autonomous digital workflows with an effortless, zero-glare paper surface.',
      },
      {
        id: 's14-b3',
        label: 'In Control',
        detail: 'Built in India for a global generation working alongside intelligent agents.',
      },
    ],
    calloutTitle: 'Next Step With Investors',
    calloutText:
      'Experience the live interactive Dristi E-Ink OS prototype today and partner with us to take Phase 2 hardware validation from desk concept to pilot production.',
    speakerNotes:
      'Pause on the closing line. Invite investors to switch to the Live Device view right inside this app and test adding tasks, running an AI agent, and toggling layouts.',
    imageUrl: HERO_IMAGE,
    imageAlt: 'Dristi E-Ink Smart Dashboard studio hero view',
  },
];
