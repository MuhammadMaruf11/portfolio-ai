const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '..', 'data', 'cms-data.json');
const currentData = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));

// 1. Update Profile Information with the 3 User Images
currentData.profile.avatarUrl = '/profile/maruf-portrait-primary.svg';
currentData.profile.aboutImageUrl = '/profile/maruf-portrait-primary.svg';
currentData.profile.aboutImageAlt = 'Muhammad Maruf - Lead Full-Stack & Frontend Architect';

currentData.profile.galleryImages = [
  {
    id: 'user-img-1',
    url: '/profile/maruf-portrait-primary.svg',
    rawUrl: '/uploads/654773888_4267274033588785_32703418922047334_n.jpg',
    alt: 'Muhammad Maruf - Lead Developer Portrait',
    caption: 'Primary Developer Portrait (Muhammad Maruf)',
    tag: 'Profile Portrait'
  },
  {
    id: 'user-img-2',
    url: '/profile/maruf-portrait-secondary.svg',
    rawUrl: '/uploads/629316664_4224792201170302_3527022306559392018_n.jpg',
    alt: 'Muhammad Maruf - Engineering in Practice',
    caption: 'Software Engineering & Architectural Craftsmanship',
    tag: 'Work & Studio'
  },
  {
    id: 'user-img-3',
    url: '/profile/3rudit3.svg',
    rawUrl: '/uploads/3rudit3.webp',
    alt: '3rudit3 Digital Persona & Badge',
    caption: '3rudit3 - Architectural Digital Persona Insignia',
    tag: 'Brand Persona'
  }
];

// 2. Comprehensive Project Data Mapped Directly from User Website Screenshots
const newProjects = [
  {
    id: 'proj-unity-accounting',
    slug: 'unity-accounting-management-system',
    name: 'Unity Accounting Management System',
    tagline: 'Enterprise multi-currency accounting & financial ERP with ledger reconciliation',
    shortDescription: 'Multi-currency business accounting software with Sales vs Purchases analytics, 2026 calendar event scheduling, Cash Book, and 350+ integrated backend endpoints.',
    longDescription: '### Architectural Overview\n\nDeveloped at Digital Decoder Ltd, the **Unity Accounting Management System** is a mission-critical financial ERP platform designed for mid-to-large enterprises. Built with Next.js, React, and robust state engines, the system synchronizes seamlessly with Laravel and Nest.js backends across 350+ REST endpoints.\n\n### Visible Screenshot Features & Modules\n- **Live Financial Dashboard**: Comparative monthly Sales vs Purchases bar charts with interactive legend toggles.\n- **Transaction Ledgers**: Real-time monitoring of Purchases, Invoices, Expenses, and multi-currency transactions.\n- **Interactive Calendar Engine**: 2026 monthly and weekly schedule planner with color-coded team milestones and client meetings.\n- **Asset & Loan Management**: Dedicated tracking of long-term business assets, depreciation schedules, and bank loans.',
    projectType: 'SaaS & ERP',
    categories: ['SaaS & ERP', 'FinTech & Web3', 'Dashboard'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/accounting-managment-system.png',
      alt: 'Unity Accounting Management System Dashboard',
      caption: 'Main financial metrics, sales comparison chart, and calendar'
    },
    images: [
      { id: 'm-1', url: '/projects/accounting-managment-system.png', alt: 'Unity Financial Dashboard', caption: 'Live Sales vs Purchases analytics and transactions ledger', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'TanStack Query'],
      backend: ['Laravel REST APIs', 'Nest.js', 'Express.js'],
      database: ['PostgreSQL', 'Redis Caching'],
      devops: ['Docker', 'Nginx', 'Netlify']
    },
    client: 'Digital Decoder Ltd / Enterprise Clients',
    year: '2023 - 2024',
    myRole: 'Lead Frontend Developer & State Architect',
    deliverables: ['Accounting Ledgers', 'Journal Entries', 'Trial Balance', 'Reconciliation UI', '350+ REST Integrations'],
    keyFeatures: ['Multi-currency support', 'Sales vs Purchases graph', 'Calendar scheduler', 'Loan & Asset modules'],
    liveUrl: 'https://accounting-managment-ddl.netlify.app'
  },
  {
    id: 'proj-payrun-hrm',
    slug: 'payrun-hrm-payroll-platform',
    name: 'Payrun HRM & Payroll Platform',
    tagline: 'High-throughput employee scheduling, automated payroll calculation & timeline engine',
    shortDescription: 'Modern workforce management SaaS featuring a virtual timeline calendar, shift allocation, leave tracking, and automated payroll dispatch.',
    longDescription: '### Architectural Overview\n\n**Payrun** is a high-performance HR & Payroll web application built for remote and hybrid engineering organizations. The platform centers around an ultra-responsive timeline view allowing managers to schedule shifts, evaluate billable hours (171h scheduled vs 89h logged), and oversee departmental workloads.\n\n### Key Capabilities\n- **Interactive Employee Timeline**: Multi-track horizontal timeline rendering real-time shifts for Design, Laravel, and Node.js teams.\n- **Shift Allocation & Leaves**: Color-coded sick leave and project deliverables with instant duration calculation.\n- **Real-Time Timers**: Live task tracking with cross-browser and mobile compatibility testing modules.',
    projectType: 'SaaS & ERP',
    categories: ['SaaS & ERP', 'Dashboard'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/payrun.webp',
      alt: 'Payrun Timeline & Employee Shifts Interface',
      caption: 'Timeline calendar with weekly shift planning'
    },
    images: [
      { id: 'm-2', url: '/projects/payrun.webp', alt: 'Payrun Employee Timeline', caption: 'Shift allocation, department filtering, and leave tracker', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Zustand'],
      backend: ['Node.js', 'Nest.js', 'GraphQL'],
      database: ['PostgreSQL', 'Prisma ORM'],
      devops: ['Docker', 'AWS ECS']
    },
    client: 'Payrun Global Inc.',
    year: '2024 - 2025',
    myRole: 'Frontend System Architect',
    deliverables: ['Custom Virtualized Timeline Engine', 'Timesheet Calendar', 'Leave Management Workflows', 'Role-Based Access'],
    keyFeatures: ['Interactive horizontal timeline', 'Live task timer', 'Departmental filter matrix', 'Automated hour calculation'],
    liveUrl: 'https://payrun.app/timeline'
  },
  {
    id: 'proj-frontliner-ai',
    slug: 'frontliner-ai-omnichannel-operating-system',
    name: 'Frontliner Omnichannel OS',
    tagline: 'Multi-vendor omnichannel commerce operating system with social channel order sync',
    shortDescription: 'Enterprise commerce dashboard orchestrating orders, revenue (৳71.5k), and delivery tracking across Facebook, Instagram, WhatsApp, and TikTok.',
    longDescription: '### Architectural Overview\n\nEngineered at HSBLCO LLC, **Frontliner** is an omnichannel business operating system built for multi-vendor merchants in South Asia. The application pulls fragmented retail channels into a unified real-time dashboard.\n\n### Key Highlights\n- **Social Channel Ingestion**: Real-time order synchronization from TikTok (45.4k orders), Facebook (15.2k), Instagram (12.8k), and WhatsApp (10.4k).\n- **Regional Sales Heat-Mapping**: Visual district breakdown across Bangladesh (Dhaka 78%, Chattogram 65%, Rajshahi 52%, Khulna 49%).\n- **Omnichannel Courier Integration**: Real-time parcel tracking and automated shipping label generation.',
    projectType: 'SaaS & ERP',
    categories: ['SaaS & ERP', 'E-Commerce', 'Dashboard'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/frontliner.png',
      alt: 'Frontliner Commerce Dashboard',
      caption: 'Omnichannel sales summary, social channel breakdown & regional data'
    },
    images: [
      { id: 'm-3', url: '/projects/frontliner.png', alt: 'Frontliner Analytics Suite', caption: 'Social channel order sync and regional sales distribution', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'TanStack Query'],
      backend: ['Node.js', 'Express', 'BullMQ Queue'],
      database: ['PostgreSQL', 'Redis'],
      devops: ['Docker', 'GCP Cloud Run']
    },
    client: 'HSBLCO LLC',
    year: '2025 - 2026',
    myRole: 'Lead Frontend Developer',
    deliverables: ['Multi-Channel Ingestion Pipeline', 'Courier Dispatch UI', 'Regional Sales Heatmap', 'Vendor Balance Ledger'],
    keyFeatures: ['Social channel order aggregation', 'Dynamic courier dispatching', 'Live earnings charts', 'Multi-vendor architecture'],
    liveUrl: 'https://frontliner.hsblco.com'
  },
  {
    id: 'proj-careon-voice',
    slug: 'careon-ai-voice-healthcare-platform',
    name: 'CareOn AI Voice & Healthcare Platform',
    tagline: 'Real-time conversational AI voice agent with automated healthcare appointment scheduling',
    shortDescription: 'Next-gen healthcare scheduler powered by conversational AI voice agents, calendar slot bookings, and automated patient reminder workflows.',
    longDescription: '### Architectural Overview\n\n**CareOn** merges real-time speech AI with medical practice operations. The platform enables clinics and health networks to deploy autonomous voice agents capable of conversational triage and interactive calendar booking.\n\n### Capabilities\n- **Voice Agent Orchestration**: Real-time synthetic voice library with custom tone calibration.\n- **Appointment Scheduler Modal**: Interactive patient booking modal capturing client name, appointment date, start/end times, and clinical notes.\n- **Call Generation & Balance**: Live balance tracker and prepaid wallet system for voice minutes and SMS follow-ups.',
    projectType: 'AI & Automation',
    categories: ['AI & Automation', 'SaaS & ERP'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/careon.png',
      alt: 'CareOn Voice Scheduler Modal',
      caption: 'Appointment booking interface with calendar and voice agent controls'
    },
    images: [
      { id: 'm-4', url: '/projects/careon.png', alt: 'CareOn Calendar & Booking', caption: 'Medical appointment scheduler and voice agent console', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'WebSockets'],
      backend: ['Node.js', 'OpenAI APIs', 'Twilio Voice', 'Express'],
      database: ['PostgreSQL', 'Prisma'],
      devops: ['Docker', 'AWS']
    },
    client: 'Stratezik / CareOn Health',
    year: '2025 - 2026',
    myRole: 'Full-Stack Frontend Engineer',
    deliverables: ['Voice Agent Configuration UI', 'Booking Calendar Engine', 'Live Call Generation Module', 'Billing Wallet System'],
    keyFeatures: ['Conversational voice booking', 'Live calendar slotting', 'Voice library switcher', 'Prepaid minute balance'],
    liveUrl: 'https://careon.ai'
  },
  {
    id: 'proj-united-edutech',
    slug: 'united-edutech-ai-answer-evaluation',
    name: 'United Edutech AI Evaluation Workspace',
    tagline: 'AI-assisted descriptive exam evaluation workspace with calibration benchmarks and rubric verification',
    shortDescription: 'Advanced academic assessment platform combining evidence-first AI grading, human moderation checkpoints, and 93% rubric consistency.',
    longDescription: '### Architectural Overview\n\nBuilt for modern academic institutions, **United Edutech** addresses the difficulty of grading descriptive exam answers at scale. The platform blends AI evaluation models with teacher oversight to ensure ethical and transparent scoring.\n\n### Key Highlights\n- **Evidence-First Scoring**: AI verdicts (e.g. 8/10) with explicit deduction reasoning based on curricular rubrics.\n- **Subject Nuance Calibration**: Specialized interpretation bands for Bangla language nuances and scientific terminology.\n- **Teacher Escalation Queue**: Instant isolation of ambiguous answers for manual educator verification.',
    projectType: 'AI & Automation',
    categories: ['AI & Automation', 'SaaS & ERP'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/united-education.png',
      alt: 'United Edutech AI Answer Evaluation Workspace',
      caption: 'Evidence-first scoring, rubric consistency, and moderation shelf'
    },
    images: [
      { id: 'm-5', url: '/projects/united-education.png', alt: 'Evaluation Workbench', caption: 'Sample student answer analysis and AI verdict', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'OpenAI / Claude API', 'Python NLP Service'],
      database: ['PostgreSQL', 'Redis'],
      devops: ['Docker', 'Kubernetes']
    },
    client: 'United Edutech Group',
    year: '2025 - 2026',
    myRole: 'Lead Frontend Architect',
    deliverables: ['Rubric Calibration Workspace', 'Automated Grading Pipeline', 'Teacher Review Queue', 'Class Routine Generator'],
    keyFeatures: ['93% rubric consistency', 'Descriptive answer grading', 'Bangla language nuance support', 'Teacher override workflow'],
    liveUrl: 'https://united-edutech.com'
  },
  {
    id: 'proj-removal-ai',
    slug: 'removal-ai-computer-vision-platform',
    name: 'Removal.AI Computer Vision Platform',
    tagline: 'AI-powered computer vision background removal platform & developer API suite',
    shortDescription: 'High-speed image processing SaaS delivering automated background cutout in 3 seconds, creative editing tools, and high-volume REST APIs.',
    longDescription: '### Architectural Overview\n\n**Removal.AI** is a cloud-based computer vision tool serving millions of e-commerce merchants, photographers, and developers. Built with high-performance canvas tooling and API integrations.\n\n### Modules\n- **Instant Cutout**: 3-second automatic subject isolation.\n- **In-Browser Editor**: Custom eraser brush, blur background presets, and marketing text overlays.\n- **Developer API**: 99% uptime guarantee with GDPR-compliant bulk image endpoints.',
    projectType: 'AI & Automation',
    categories: ['AI & Automation'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/remove-bg.png',
      alt: 'Removal.AI Background Remover Interface',
      caption: 'Image upload dropzone, precision cutout preview, and editing controls'
    },
    images: [
      { id: 'm-6', url: '/projects/remove-bg.png', alt: 'Removal.AI Workspace', caption: 'Interactive background removal workspace', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['Next.js', 'React.js', 'HTML5 Canvas', 'Tailwind CSS'],
      backend: ['Python FastAPI', 'TensorFlow / PyTorch', 'Node.js Proxy'],
      database: ['MongoDB', 'AWS S3'],
      devops: ['Cloudflare CDN', 'Docker']
    },
    client: 'Removal AI LTD',
    year: '2023 - 2024',
    myRole: 'Frontend Lead & Canvas Engine Engineer',
    deliverables: ['Canvas Photo Editor', 'Drag & Drop Processing Pipeline', 'API Documentation Portal', 'Batch Upload Engine'],
    keyFeatures: ['3-second background removal', 'Client-side photo editor', 'Batch image processing', 'High-speed CDN delivery'],
    liveUrl: 'https://removal.ai'
  },
  {
    id: 'proj-gnclbd',
    slug: 'gulshan-north-club-erp-portal',
    name: 'Gulshan North Club LTD (GNCLBD)',
    tagline: 'Comprehensive club membership, accounts ledger & facility management portal',
    shortDescription: 'Enterprise portal providing member identity authentication, ledger management, department budget accounting, and POS reconciliation.',
    longDescription: '### Architectural Overview\n\nDeveloped for **Gulshan North Club LTD**, one of Dhaka’s prestigious private community institutions. The application unifies administrative bookkeeping, member authentication, and facility operations into a secure portal.\n\n### Key Features\n- **Department-Based Authentication**: Secure sign-in system segmented by department, user ID, and masked password.\n- **Financial Ledgers**: Real-time balance sheets, income statements, and annual budget allocation views.\n- **POS Reconciliation**: Instant terminal sales sync for restaurants, banquets, and athletic facilities.',
    projectType: 'SaaS & ERP',
    categories: ['SaaS & ERP', 'Dashboard'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/gnclbd.png',
      alt: 'Gulshan North Club Member Portal Login',
      caption: 'Departmental login interface with ledger background'
    },
    images: [
      { id: 'm-7', url: '/projects/gnclbd.png', alt: 'GNCLBD Portal', caption: 'Club ERP login and member accounting gateway', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Laravel API', 'Node.js'],
      database: ['MySQL', 'Redis'],
      devops: ['Nginx', 'Ubuntu Server']
    },
    client: 'Gulshan North Club LTD',
    year: '2023 - 2024',
    myRole: 'Lead Frontend Developer',
    deliverables: ['Department Authentication Portal', 'Accounts Ledger Views', 'Membership Status Dashboard', 'Terminal Billing Sync'],
    keyFeatures: ['Role-based department sign-in', 'Financial ledger reports', 'POS integration', 'High security protocols'],
    liveUrl: 'https://gnclbd.com'
  },
  {
    id: 'proj-brandszone-global',
    slug: 'brandszone-global-ecommerce-platform',
    name: 'BrandsZone Global E-Commerce',
    tagline: 'Modern ethical apparel & lifestyle e-commerce store with high-performance product browsing',
    shortDescription: 'Global retail fashion destination featuring ethically sourced lifestyle apparel, category mega-menus, and flash sales event countdowns.',
    longDescription: '### Architectural Overview\n\n**BrandsZone Global** is a sleek, modern e-commerce storefront dedicated to sustainable and ethical apparel. Engineered with Next.js for maximum performance and sub-second catalog navigation.\n\n### Visible Features\n- **Ethical Apparel Showcase**: Hero banner highlighting sustainable sourcing with direct CTA navigation.\n- **Product Taxonomy Mega-Menu**: Dropdown hierarchy covering men, women, lifestyle essentials, and home decor.\n- **Quarterly Sales Banner**: Promotional banner with discount triggers up to 25% off.',
    projectType: 'E-Commerce',
    categories: ['E-Commerce'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/brand-zone-global.png',
      alt: 'BrandsZone Global Hero & Showcase',
      caption: 'Ethically Sourced lifestyle apparel storefront'
    },
    images: [
      { id: 'm-8', url: '/projects/brand-zone-global.png', alt: 'BrandsZone Storefront', caption: 'High-performance lifestyle e-commerce layout', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'Stripe API'],
      database: ['PostgreSQL', 'Prisma'],
      devops: ['Vercel', 'Cloudflare CDN']
    },
    client: 'BrandsZone Global',
    year: '2024 - 2025',
    myRole: 'Lead Frontend Developer',
    deliverables: ['Responsive E-Commerce Storefront', 'Product Mega-Menu', 'Checkout & Payment Flow', 'Cart Engine'],
    keyFeatures: ['Faceted search', 'Sustainable brand storytelling', 'Multi-currency checkout', 'Mobile-first layout'],
    liveUrl: 'https://brandszoneglobal.com'
  },
  {
    id: 'proj-ecommerce-go-devs',
    slug: 'go-devs-fashion-marketplace',
    name: 'GO Devs Men & Women Fashion',
    tagline: 'Full-featured apparel e-commerce marketplace with dynamic variant selection and promo engines',
    shortDescription: 'A dynamic online retail store with seasonal countdown deals, multi-category men/women formalwear, and customer review systems.',
    longDescription: '### Architectural Overview\n\nBuilt for **GO Devs**, this full-fledged fashion marketplace handles high traffic sales campaigns. Features dynamic sizing grids, bundle discounts, and fast cart persistence.\n\n### Modules\n- **Curated Collections**: Men Collection, formal suits, gowns, and footwear.\n- **Timed Flash Sales**: Countdown timer card (e.g., 32 days, 04 hrs, 00 mins) offering up to 50% discounts.\n- **Best-Selling Feed**: Dynamic product listing in Bangladeshi Taka (Tk 2200.00) with quick add-to-cart.',
    projectType: 'E-Commerce',
    categories: ['E-Commerce'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/ecommerce-go-devs.webp',
      alt: 'GO Devs E-Commerce Fashion Store',
      caption: 'Apparel collections, best sellers, and countdown flash sale'
    },
    images: [
      { id: 'm-9', url: '/projects/ecommerce-go-devs.webp', alt: 'GO Devs Storefront', caption: 'Product catalog and promotional pricing modules', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'bKash / Nagad API'],
      database: ['MongoDB', 'Mongoose'],
      devops: ['Vercel', 'AWS']
    },
    client: 'GO Devs',
    year: '2024 - 2025',
    myRole: 'Frontend Developer',
    deliverables: ['Catalog Grid', 'Filter Taxonomy', 'Countdown Deal Banner', 'Local Payment Integration'],
    keyFeatures: ['Dynamic cart state', 'Countdown promo engine', 'Bangladeshi currency support', 'Smooth animations'],
    liveUrl: 'https://ecommerce.godevs.net'
  },
  {
    id: 'proj-dreamview-electronics',
    slug: 'dream-view-electronics-brand-portal',
    name: 'Dream View Electronics',
    tagline: 'Consumer electronics & Smart TV manufacturer portal with product catalog & warranty tracker',
    shortDescription: 'Corporate and retail portal for Smart TV importers showcasing 24\", 32\", and 40\" FHD models with warranty claim registration.',
    longDescription: '### Architectural Overview\n\n**Dream View Electronics** represents an established consumer electronics manufacturer and importer. The website provides prospective buyers with detailed hardware specifications and owners with warranty service inquiries.\n\n### Featured Modules\n- **Product Lineup**: 24\", 32\", and 40\" FHD Smart TV models with vivid color profile specs.\n- **Warranty Engine**: Service warranty and parts warranty validation system.\n- **Accessories Catalog**: Remotes, cables, wall mounts, and soundbars.',
    projectType: 'E-Commerce',
    categories: ['E-Commerce', 'Agency & Portfolios'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/dreamview.webp',
      alt: 'Dream View Electronics Brand Portal',
      caption: 'Smart LED TV catalog, company background, and warranty support'
    },
    images: [
      { id: 'm-10', url: '/projects/dreamview.webp', alt: 'Dream View TV Showcase', caption: 'Full product line specifications and warranty terms', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'Express'],
      database: ['PostgreSQL'],
      devops: ['Netlify', 'Cloudflare']
    },
    client: 'Dream View Electronics Ltd.',
    year: '2023 - 2024',
    myRole: 'Frontend Developer',
    deliverables: ['Product Showcase Pages', 'Warranty Registration Form', 'Accessories Catalog', 'Corporate About Us'],
    keyFeatures: ['Interactive TV specs', 'Warranty lookup tool', 'Dealer inquiry forms', 'Fast mobile loading'],
    liveUrl: 'https://dreamviewelectronics.com'
  },
  {
    id: 'proj-hashrid',
    slug: 'hashrid-web3-social-protocol',
    name: 'Hashrid Web3 Social Protocol',
    tagline: 'Gamified Web3 social protocol uniting AI personas, on-chain meme battles & clout monetization',
    shortDescription: 'Decentralized social platform where crypto enthusiasts create AI personas, duel with memes, earn on-chain XP clout, and unlock NFT badges.',
    longDescription: '### Architectural Overview\n\n**Hashrid** reimagines crypto social networking as a gamified protocol. Users engage in AI-powered meme duels, build their on-chain alter ego, and monetize cultural clout without requiring native tokens.\n\n### Key Highlights\n- **AI Persona Creator**: Interactive tool generating unique crypto identity attributes and voice lore.\n- **Meme Battles (PvP Arena)**: Head-to-head viral meme competitions scored by community votes.\n- **XP-Based Leaderboard & NFT Vault**: On-chain leveling engine tracking reputation and badge claims.',
    projectType: 'FinTech & Web3',
    categories: ['FinTech & Web3', 'AI & Automation'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/hashrid.webp',
      alt: 'Hashrid Web3 Social Protocol Homepage',
      caption: 'Neon futuristic Web3 UI with AI persona creator and PvP arena'
    },
    images: [
      { id: 'm-11', url: '/projects/hashrid.webp', alt: 'Hashrid Protocol Console', caption: 'Gamified social architecture and meme battle arena', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
      backend: ['Node.js', 'Web3.js', 'Ethers.js'],
      database: ['MongoDB', 'IPFS'],
      devops: ['Vercel', 'Alchemy']
    },
    client: 'Hashrid Protocol Labs',
    year: '2025',
    myRole: 'Lead Frontend Web3 Architect',
    deliverables: ['Web3 Neon Design System', 'AI Persona Generator UI', 'PvP Meme Arena', 'Wallet Waitlist Engine'],
    keyFeatures: ['Gamified XP tracking', 'No-token monetization model', 'Futuristic neon UI', 'Web3 wallet integration'],
    liveUrl: 'https://hashrid.xyz'
  },
  {
    id: 'proj-banking-api',
    slug: 'api-banking-platform-gateway',
    name: 'API Banking Platform',
    tagline: 'High-security financial API gateway bridging merchant checkouts, Moneris & multi-bank settlement',
    shortDescription: 'Comprehensive Open Banking portal outlining payment gateway workflows, cardholder authorization sequences, and tokenized APIs.',
    longDescription: '### Architectural Overview\n\nEngineered at Digital Decoder Ltd, **API Banking** is a fintech solution documentation and customer integration portal detailing secure payment card association workflows.\n\n### Visual Features\n- **Moneris Gateway Sequence**: Detailed step-by-step transaction flow from Merchant Website -> Moneris Gateway -> Card Brand -> Issuing Bank.\n- **Alternative Payment Solutions**: Documentation for Hosted Pay Pages, Batch Uploading, and Card Tokenization.\n- **Security Architecture**: High-speed RESTful documentation for developer onboarding.',
    projectType: 'FinTech & Web3',
    categories: ['FinTech & Web3', 'SaaS & ERP'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/banking-api.webp',
      alt: 'API Banking Platform Homepage',
      caption: 'Fintech API platform architecture and Moneris payment flow'
    },
    images: [
      { id: 'm-12', url: '/projects/banking-api.webp', alt: 'Banking Gateway Flow', caption: 'Authorization sequence and payment documentation', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'Banking REST APIs'],
      database: ['PostgreSQL'],
      devops: ['Docker', 'Nginx']
    },
    client: 'Digital Decoder Ltd / Moneris Partner',
    year: '2023 - 2024',
    myRole: 'Frontend Developer',
    deliverables: ['Interactive Workflow Diagrams', 'Developer Documentation Portal', 'API Integration Tester'],
    keyFeatures: ['Moneris gateway visualization', 'Security tokenization UI', 'Developer onboarding guides'],
    liveUrl: 'https://apibanking.digitaldecoder.com'
  },
  {
    id: 'proj-biltoken',
    slug: 'bill-token-unruggable-meme-launchpad',
    name: '$BILL Token Meme Launchpad',
    tagline: 'Unruggable meme coin launchpad and tokenomics ecosystem on Ethereum & BSC',
    shortDescription: 'DeFi launchpad interface with 1 Billion fixed supply tokenomics, liquidity locks on Team Finance, roadmap milestones, and DEX links.',
    longDescription: '### Architectural Overview\n\n**$BILL** provides confidence to meme coin buyers through locked liquidity and verified tokenomics. The platform delivers real-time smart contract data, decentralized swap shortcuts, and multi-tier launchpad access.\n\n### Visible Features\n- **Fixed Supply Counter**: 1,000,000,000 fixed token supply with Etherscan contract validation.\n- **Locked Liquidity Verification**: Team Equity Lock verification links to team.finance and Uniswap.\n- **Interactive Roadmap**: Stepper tracking Launch, Preparing to Scale, and Scale $BILL and NoRug.com.',
    projectType: 'FinTech & Web3',
    categories: ['FinTech & Web3'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/biltoken.webp',
      alt: '$BILL Token Launchpad & Tokenomics',
      caption: 'Tokenomics, liquidity locks, and roadmap stepper'
    },
    images: [
      { id: 'm-13', url: '/projects/biltoken.webp', alt: '$BILL Platform', caption: 'DeFi launchpad and tokenomics metrics', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS'],
      backend: ['Web3.js', 'Etherscan API'],
      database: ['Ethereum / BSC RPC Nodes'],
      devops: ['Vercel', 'IPFS']
    },
    client: 'Bill Token Foundation',
    year: '2023',
    myRole: 'Frontend Web3 Developer',
    deliverables: ['Tokenomics Infographic Layout', 'Roadmap Stepper UI', 'DEX Quick Swap Links', 'Liquidity Lock Modal'],
    keyFeatures: ['Live supply counters', 'Web3 linkouts to Uniswap & DEXTools', 'Dark theme DeFi aesthetic'],
    liveUrl: 'https://billtoken.org'
  },
  {
    id: 'proj-qanun',
    slug: 'qanun-legaltech-bangladesh-platform',
    name: 'Qanun LegalTech Bangladesh',
    tagline: 'Bangladesh premier 24/7 on-demand legal consulting and corporate compliance platform',
    shortDescription: 'National legal platform offering 24/7 lawyer video advice, VAT return filings, BIDA foreign investment registration, and corporate contracts.',
    longDescription: '### Architectural Overview\n\n**Qanun** is Bangladesh’s premier legal technology marketplace. The portal bridges licensed advocates with citizens, SMEs, and foreign corporations needing verified legal filings.\n\n### Featured Services\n- **24/7 Urgent Legal Consultation**: Direct audio/video consults with licensed advocates.\n- **Corporate Compliance**: BIDA registration, RJSC partnership deeds, trade license, and DBID approvals.\n- **Taxation & VAT**: Zero-percent VAT returns, business audit preparations, and fire safety plans.',
    projectType: 'SaaS & ERP',
    categories: ['SaaS & ERP', 'Agency & Portfolios'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/qanun.webp',
      alt: 'Qanun LegalTech Bangladesh Platform',
      caption: '24/7 legal consultation, BIDA registration, and corporate compliance catalog'
    },
    images: [
      { id: 'm-14', url: '/projects/qanun.webp', alt: 'Qanun Legal Services', caption: 'Comprehensive legal service marketplace in Bengali', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'bKash / Nagad API'],
      database: ['PostgreSQL'],
      devops: ['Docker', 'Nginx']
    },
    client: 'Qanun All Rights Reserved',
    year: '2024 - 2025',
    myRole: 'Lead Frontend Developer',
    deliverables: ['Service Catalog Grid in Bengali', 'Consultation Booking Engine', 'Advocate Onboarding Workflow', 'Payment Gateway Integration'],
    keyFeatures: ['Bilingual Bengali/English UI', 'BIDA & RJSC service forms', 'Corporate legal packages', 'Mobile app promo integration'],
    liveUrl: 'https://qanun.com.bd'
  },
  {
    id: 'proj-sohojogi',
    slug: 'sohojogi-blue-collar-marketplace',
    name: 'Sohojogi Blue-Collar Marketplace',
    tagline: 'Hyperlocal on-demand skilled technician & workforce service marketplace',
    shortDescription: 'Empowering skilled blue-collar workers across Bangladesh with video resume profiles, instant hiring connections, and category search.',
    longDescription: '### Architectural Overview\n\n**Sohojogi (সহযোগী)** connects households and corporate facilities with verified local technicians, electricians, housekeepers, and photographers across Bangladesh.\n\n### Visible Highlights\n- **Worker Categories**: Technician, Photographer, Housekeeping, and Labor/Helper.\n- **How It Works Flow**: Account creation, video resume uploads, and direct hirer reach.\n- **Mobile App Ingestion**: Native Android and iOS app downloads for field technicians.',
    projectType: 'SaaS & ERP',
    categories: ['SaaS & ERP', 'Agency & Portfolios'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/sohojogi.webp',
      alt: 'Sohojogi Service Marketplace Homepage',
      caption: 'Bengali blue-collar worker platform and service categories'
    },
    images: [
      { id: 'm-15', url: '/projects/sohojogi.webp', alt: 'Sohojogi Platform', caption: 'Technician marketplace and workflow explanation', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'Firebase'],
      database: ['MongoDB'],
      devops: ['Vercel', 'GCP']
    },
    client: 'Sohojogi Tech',
    year: '2024',
    myRole: 'Frontend Developer',
    deliverables: ['Category Carousel', 'Onboarding Stepper', 'App Download Landing Section', 'Partner Badges'],
    keyFeatures: ['Bangla typography optimization', 'Worker video resume player', 'Mobile app redirection', 'Partner trust showcase'],
    liveUrl: 'https://sohojogi.app'
  },
  {
    id: 'proj-skillshoot',
    slug: 'skillshoot-elearning-platform',
    name: 'Skill Shoot E-Learning Platform',
    tagline: 'Interactive e-learning SaaS with curated developer courses, video streaming & mentor office hours',
    shortDescription: 'Modern edtech platform offering coding and design courses, tiered subscriptions ($50 base, $100 pro, $200 enterprise), and mentorship.',
    longDescription: '### Architectural Overview\n\n**Skill Shoot** offers tech education for emerging software developers and UX designers. Features interactive curriculum playlists, mentor matching, and video streaming.\n\n### Modules\n- **Course of the Week**: Dynamic cards for PHP, team management, and database structures.\n- **Tiered Subscriptions**: Base ($50/mo), Pro ($100/6mo), and Enterprise ($200/yr).\n- **Mentor Directory**: Booking office hours with industry professionals.',
    projectType: 'SaaS & ERP',
    categories: ['SaaS & ERP', 'Agency & Portfolios'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/skillshoot.webp',
      alt: 'Skill Shoot E-Learning Platform',
      caption: 'Green emerald edtech layout with courses, mentors, and pricing plans'
    },
    images: [
      { id: 'm-16', url: '/projects/skillshoot.webp', alt: 'Skill Shoot Curriculum', caption: 'Course listing and tiered subscription engine', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'Stripe'],
      database: ['PostgreSQL', 'Prisma'],
      devops: ['Vercel', 'AWS CloudFront']
    },
    client: 'Skill Shoot Education',
    year: '2023 - 2024',
    myRole: 'Frontend Developer',
    deliverables: ['Curriculum Video Player', 'Subscription Pricing Cards', 'Mentor Booking Flow', 'Testimonial Carousel'],
    keyFeatures: ['Tiered pricing plans', 'Video streaming player', 'Testimonial reviews', 'Modern green branding'],
    liveUrl: 'https://skillshoot.net'
  },
  {
    id: 'proj-equity-real-estate',
    slug: 'equity-real-estate-midcity-tower',
    name: 'Equity Real Estate & Midcity Tower',
    tagline: 'High-end luxury real estate portfolio showcasing architectural landmarks & residential towers',
    shortDescription: 'Architectural showcase presenting 25 years of luxury residential projects in Bangladesh, featuring the flagship 70-storied Midcity Condominium.',
    longDescription: '### Architectural Overview\n\nBuilt for **Equity Properties Management Ltd**, one of Chattogram’s premier real estate development firms. The website balances high-resolution architectural photography with unit specifications.\n\n### Visible Projects\n- **Midcity Condominium**: 70-storied residential tower on 44.67 Katha land with 148 luxury apartments and 84 car parking slots.\n- **Equity Gallery & 25-Year Timeline**: 100+ square meters developed, 80+ green spaces, and 50+ skilled professionals.',
    projectType: 'Agency & Portfolios',
    categories: ['Agency & Portfolios', 'Frontend'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/equity-real-estate.webp',
      alt: 'Equity Real Estate Midcity Tower Showcase',
      caption: 'Luxury residential architecture, 70-storied Midcity tower, and project metrics'
    },
    images: [
      { id: 'm-17', url: '/projects/equity-real-estate.webp', alt: 'Equity Properties Architecture', caption: 'High-end architectural renders and project specifications', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
      backend: ['Node.js', 'Headless CMS'],
      database: ['PostgreSQL'],
      devops: ['Vercel', 'Cloudflare']
    },
    client: 'Equity Properties Management Ltd.',
    year: '2024',
    myRole: 'Lead Frontend Developer & UI Animator',
    deliverables: ['Architectural Renders Carousel', 'Unit Specs Breakdown Grid', '25-Year Reliability Metrics', 'Interactive Contact Ingestion'],
    keyFeatures: ['Fluid parallax scroll', 'Property specs breakdown', 'High-res image optimization', 'Brand typography'],
    liveUrl: 'https://equity.com.bd'
  },
  {
    id: 'proj-aleafina',
    slug: 'alea-fina-luxury-winery-showcase',
    name: 'Alea Fina Luxury Winery',
    tagline: 'Ultra-premium winery digital brand experience with bespoke typography & narrative scroll',
    shortDescription: 'Cinematic brand experience showcasing Rutherford Bench Cabernet Sauvignon with monochromatic vineyard photography and vintage archives.',
    longDescription: '### Architectural Overview\n\n**Alea Fina** is an artisanal winery based in Hopland, Mendocino County, California. The digital experience reflects their philosophy: *An Abiding Devotion to the Finer Details*.\n\n### Visual Details\n- **Hero Bottle Presentation**: Focused spotlight on Rutherford Bench Cabernet Sauvignon.\n- **Winemaking Story**: Monochromatic vineyard and cellar photography highlighting terroir and craft.\n- **Vintage Archive**: Historical exploration of the 2017 vintage and tasting notes.',
    projectType: 'Agency & Portfolios',
    categories: ['Agency & Portfolios', 'E-Commerce'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/aleafina.webp',
      alt: 'Alea Fina Luxury Wine Showcase',
      caption: 'Dark minimalist winery presentation with Rutherford Bench Cabernet Sauvignon'
    },
    images: [
      { id: 'm-18', url: '/projects/aleafina.webp', alt: 'Alea Fina Digital Brand', caption: 'Bespoke typography and narrative winemaking scroll', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
      backend: ['Node.js'],
      database: ['Headless CMS'],
      devops: ['Vercel', 'CDN']
    },
    client: 'Alea Fina Wines (Hopland, CA)',
    year: '2023 - 2024',
    myRole: 'Frontend Developer & Interaction Designer',
    deliverables: ['Narrative Scroll Experience', 'Vintage Tasting Notes View', 'Bottle 3D Angle Presentation', 'Minimalist Typography System'],
    keyFeatures: ['Dark luxury aesthetic', 'Zero layout shift', 'Cinematic imagery pacing', 'Responsive mobile layout'],
    liveUrl: 'https://aleafina.wine'
  },
  {
    id: 'proj-rexroth',
    slug: 'rexroth-industrial-parts-procurement',
    name: 'Rexroth Industrial Parts Procurement',
    tagline: 'Industrial machinery spare parts catalog & global B2B procurement search system',
    shortDescription: 'Global e-commerce search platform for certified Bosch Rexroth hydraulic pumps, valves, and motors with MNR part number lookup.',
    longDescription: '### Architectural Overview\n\n**Rexroth-Parts** serves industrial plants, marine operations, and manufacturing facilities worldwide. The platform enables engineers to locate elusive replacement components by entering specific MNR numbers or machine codes with guaranteed 24-72 hour global shipping.',
    projectType: 'Agro & Industrial',
    categories: ['Agro & Industrial', 'E-Commerce'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/rexroth.webp',
      alt: 'Rexroth Industrial Parts Search Engine',
      caption: 'MNR code part lookup and Bosch Rexroth certified inventory'
    },
    images: [
      { id: 'm-19', url: '/projects/rexroth.webp', alt: 'Rexroth Parts Catalog', caption: 'Hydraulics, motors, and industrial component catalog', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'Elasticsearch'],
      database: ['PostgreSQL'],
      devops: ['AWS', 'Docker']
    },
    client: 'Rexroth-Parts Partner',
    year: '2023',
    myRole: 'Frontend Search Architect',
    deliverables: ['MNR Part Search Autocomplete', 'Technical Specs Matrix', 'Worldwide Cart & Quote Engine', 'Currency & Language Switcher'],
    keyFeatures: ['MNR number search engine', 'Multi-currency (EUR/USD)', 'Technical documentation lookup', 'Certified partner badge integration'],
    liveUrl: 'https://rexroth-parts.com'
  },
  {
    id: 'proj-grandeur',
    slug: 'grandeur-technologies-isp-solutions',
    name: 'Grandeur Technologies ISP Solutions',
    tagline: 'High-speed ISP infrastructure, captive portal billing & enterprise telecommunications platform',
    shortDescription: 'Comprehensive telecommunications portal featuring ISP billing software, WiFi solutions for labor camps, A2P SMS, and tiered bandwidth plans.',
    longDescription: '### Architectural Overview\n\n**Grandeur Technologies & Trading LLC** is a telecommunications provider delivering enterprise internet and network infrastructure. The platform features transparent bandwidth pricing ($15 to $250/mo), labor camp hotspot provisioning, and cloud PBX services.',
    projectType: 'Agro & Industrial',
    categories: ['Agro & Industrial', 'SaaS & ERP'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/grandeur.webp',
      alt: 'Grandeur Technologies ISP Portal',
      caption: 'Internet service pricing plans, WiFi solutions, and billing software'
    },
    images: [
      { id: 'm-20', url: '/projects/grandeur.webp', alt: 'Grandeur ISP Console', caption: 'Bandwidth tiers, A2P SMS, and network solutions', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'MikroTik API Integration'],
      database: ['PostgreSQL'],
      devops: ['Linux VPS', 'Nginx']
    },
    client: 'Grandeur Technologies & Trading LLC',
    year: '2023 - 2024',
    myRole: 'Frontend Developer',
    deliverables: ['Bandwidth Pricing Matrix', 'Captive Portal Integration', 'Service Inquiry Workflow', 'Network Solutions Catalog'],
    keyFeatures: ['Tiered pricing switcher', 'Labor camp WiFi solutions', 'Direct connection request form', 'Mobile responsive UI'],
    liveUrl: 'https://grandeur.ae'
  },
  {
    id: 'proj-theniotech',
    slug: 'the-niotech-smart-living-automation',
    name: 'The NioTech Smart Living Automation',
    tagline: 'IoT smart home automation platform integrating KNX, climate control & voice orchestration',
    shortDescription: 'Full smart home automation portal integrating Schneider Electric, Legrand, HDL, KNX, and Yale smart locks with HVAC and lighting control.',
    longDescription: '### Architectural Overview\n\n**NioTech Smart Solutions** engineers residential and commercial IoT environments. The portal illustrates full smart home integration including motorized blinds, climate presets, and multi-brand hardware compatibility (KNX, Zennio, Yale, Legrand).',
    projectType: 'AI & Automation',
    categories: ['AI & Automation', 'Agency & Portfolios'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/theniotech.webp',
      alt: 'The NioTech Smart Living Automation',
      caption: 'Full automation solutions, KNX integration, and brand ecosystem'
    },
    images: [
      { id: 'm-21', url: '/projects/theniotech.webp', alt: 'NioTech IoT Ecosystem', caption: 'HVAC, blinds, lighting, and Schneider Electric automation', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'MQTT / WebSocket Service'],
      database: ['MongoDB'],
      devops: ['Vercel', 'AWS IoT']
    },
    client: 'NioTech Smart Solutions Ltd.',
    year: '2023 - 2024',
    myRole: 'Lead Frontend Developer',
    deliverables: ['Interactive Smart Home Theme Selector', 'Hardware Brand Carousel', 'Client Experience Reviews', 'Automated Quote Calculator'],
    keyFeatures: ['KNX & Schneider Electric partner showcase', 'Interactive sensor layout', 'Video integration', 'Modern teal branding'],
    liveUrl: 'https://theniotech.com'
  },
  {
    id: 'proj-maria-trusted-purity',
    slug: 'maria-agro-farm-conglomerate-portal',
    name: 'Maria Agro Farm & Conglomerate',
    tagline: 'Conglomerate enterprise portal for agricultural production, food processing & hospitality',
    shortDescription: 'Corporate conglomerate portal for Maria Group of Companies, spanning organic agro-industries, Hotel Maria Inn, and international trade.',
    longDescription: '### Architectural Overview\n\n**Maria Group of Companies** is an agro-industrial conglomerate headquartered in Rajshahi, Bangladesh. The portal presents their multi-sector holdings including Maria Agro Food Industries, Ismail Tower, and sustainable farming initiatives.',
    projectType: 'Agro & Industrial',
    categories: ['Agro & Industrial'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/maria-trusted-purity.webp',
      alt: 'Maria Group & Agro Farm Portal',
      caption: 'Agricultural production, CEO address, and subsidiary brands'
    },
    images: [
      { id: 'm-22', url: '/projects/maria-trusted-purity.webp', alt: 'Maria Group Corporate', caption: 'Agro services, hotel hospitality, and organic farming', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Express'],
      database: ['PostgreSQL'],
      devops: ['Nginx', 'Ubuntu']
    },
    client: 'Maria Group of Companies',
    year: '2024',
    myRole: 'Frontend Developer',
    deliverables: ['Subsidiary Brand Navigation', 'Agro Services Grid', 'Sustainability Blog Feed', 'Corporate Leadership Section'],
    keyFeatures: ['Multi-brand corporate architecture', 'Organic agricultural gallery', 'CSR & Vision showcase', 'Bilingual contact channels'],
    liveUrl: 'https://mariagroupbd.com'
  },
  {
    id: 'proj-musaifa-agro',
    slug: 'musaifa-agro-cattle-farm-livestock',
    name: 'Musaifa Agro Cattle Farm',
    tagline: 'Modern livestock breeding & dairy farm portal with cattle catalog and veterinary advisory',
    shortDescription: 'Agricultural breeding portal showcasing Holstein Friesian, Aberdeen Angus, and Belgian Blue livestock with veterinary care blogs.',
    longDescription: '### Architectural Overview\n\n**Musaifa Agro** unites time-tested livestock traditions with modern veterinary science. The portal serves livestock farmers, dairy cooperatives, and cattle enthusiasts across Bangladesh with breed profiles and feeding guides.',
    projectType: 'Agro & Industrial',
    categories: ['Agro & Industrial'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/musaifa-agro.webp',
      alt: 'Musaifa Agro Livestock Breeding Portal',
      caption: 'Holstein Friesian, Aberdeen Angus & Belgian Blue cattle catalog'
    },
    images: [
      { id: 'm-23', url: '/projects/musaifa-agro.webp', alt: 'Musaifa Cattle Showcase', caption: 'Agricultural heritage, blog lead-in, and cattle breed profiles', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Express'],
      database: ['MongoDB'],
      devops: ['Vercel']
    },
    client: 'Musaifa Agro Farm',
    year: '2024',
    myRole: 'Frontend Developer',
    deliverables: ['Cattle Breed Profile Cards', 'Agricultural Heritage Blog', 'Direct Farmer Contact Form', 'Hero Illustration Layout'],
    keyFeatures: ['High-impact cattle illustration', 'Breeding specification cards', 'Interactive mail inquiry form', 'Nature green theme'],
    liveUrl: 'https://musaifaagro.com'
  },
  {
    id: 'proj-source-direct',
    slug: 'centro-source-direct-apparels-manufacturing',
    name: 'Centro / Source Direct Apparels',
    tagline: 'International apparel design & supply-chain manufacturing portal for global retail brands',
    shortDescription: 'Global fashion manufacturing and supply-chain portal coordinating menswear and womenswear collections for UK, Hong Kong, and international retail partners.',
    longDescription: '### Architectural Overview\n\n**CENTRO / Source Direct** is an international apparel manufacturing powerhouse with headquarters in the UK, Hong Kong, and Dhaka, Bangladesh. The portal presents their design studio, sustainable fabric development, and corporate social responsibility (CSR) programs.',
    projectType: 'Agency & Portfolios',
    categories: ['Agency & Portfolios', 'Agro & Industrial'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/source-direct.webp',
      alt: 'Centro Source Direct Apparel Manufacturing',
      caption: 'Apparel lines, menswear/womenswear, and global retail partnerships'
    },
    images: [
      { id: 'm-24', url: '/projects/source-direct.webp', alt: 'Centro Fashion Manufacturing', caption: 'Supply chain management, leadership, and partner brands', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'REST APIs'],
      database: ['PostgreSQL'],
      devops: ['AWS', 'Cloudflare']
    },
    client: 'CENTRO / Source Direct Apparels',
    year: '2023 - 2024',
    myRole: 'Frontend Developer',
    deliverables: ['Product Lines Gallery', 'Global Partner Showcase (Target, Bluey, Mooks)', 'CSR & Sustainability Section', 'Career & CV Upload Form'],
    keyFeatures: ['Editorial monochrome lookbook', 'Global partner logos', 'Interactive resume submission form', 'High-res lookbook'],
    liveUrl: 'https://sourcedirect.com'
  },
  {
    id: 'proj-pick-visa',
    slug: 'pick-visa-travel-portal-engine',
    name: 'Pick Visa Travel Portal',
    tagline: 'Digital travel visa processing engine with real-time eligibility check & embassy documentation',
    shortDescription: 'International visa processing platform trusted by 50,000+ travelers with destination guidelines (USA, UK, Canada, UAE, Turkey) and blogs.',
    longDescription: '### Architectural Overview\n\n**Pick Visa** simplifies international travel visa applications. The web platform features real-time country eligibility checkers, embassy documentation requirements, and processing timeline estimates.',
    projectType: 'Agency & Portfolios',
    categories: ['Agency & Portfolios', 'SaaS & ERP'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/pick-visa.webp',
      alt: 'Pick Visa Online Application Portal',
      caption: 'Visa application search bar, top destinations, and travel blogs'
    },
    images: [
      { id: 'm-25', url: '/projects/pick-visa.webp', alt: 'Pick Visa Engine', caption: 'Destination selection and visa chance calculator', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'Stripe API'],
      database: ['PostgreSQL'],
      devops: ['Vercel', 'AWS']
    },
    client: 'Pick Visa International',
    year: '2023 - 2024',
    myRole: 'Frontend Developer',
    deliverables: ['Visa Search & Citizen Dropdown', 'Destination Country Guides', 'Travel Blog Archive', 'Trustpilot & Rating Integration'],
    keyFeatures: ['Interactive search inputs', 'Country processing time indicators', 'Traveler review integrations', 'Multi-step application flow'],
    liveUrl: 'https://pickvisa.com'
  },
  {
    id: 'proj-techvault',
    slug: 'techvault-software-ai-cloud-solutions',
    name: 'TechVault Software & AI Solutions',
    tagline: 'Full-cycle software consultancy specializing in AI engineering & cloud microservices',
    shortDescription: 'Enterprise software agency platform showcasing Artificial Intelligence, Data Science, and Cloud Infrastructure management services.',
    longDescription: '### Architectural Overview\n\n**TechVault Ltd** is a software engineering consultancy delivering cloud solutions, data science models, and bespoke ERP platforms for commercial clients across Bangladesh and abroad.',
    projectType: 'Agency & Portfolios',
    categories: ['Agency & Portfolios', 'AI & Automation'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/techvault.webp',
      alt: 'TechVault Software & AI Solutions',
      caption: 'AI services, client metrics, and cloud management suite'
    },
    images: [
      { id: 'm-26', url: '/projects/techvault.webp', alt: 'TechVault Agency Suite', caption: 'Data science, machine learning, and project portfolio', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Express'],
      database: ['PostgreSQL'],
      devops: ['Docker', 'Nginx']
    },
    client: 'TechVault Ltd.',
    year: '2023',
    myRole: 'Frontend Developer',
    deliverables: ['Services Matrix', 'Client Experience Counters (30 finished projects)', 'Portfolio Carousels', 'Inquiry Ingestion'],
    keyFeatures: ['Deep blue tech theme', 'Completed project metrics', 'AI and Cloud service cards', 'Clean typography'],
    liveUrl: 'https://techvaultltd.com'
  },
  {
    id: 'proj-infolook',
    slug: 'infolook-ux-ui-design-agency',
    name: 'InfoLook UX/UI Design Agency',
    tagline: 'Award-winning digital UX agency and component design system showcase',
    shortDescription: 'High-fidelity design agency website presenting brand identity projects, mobile UI wireframes, and collaborative team design systems.',
    longDescription: '### Architectural Overview\n\nDuring my contractual frontend engineering at **InfoLook**, I transformed intricate Figma design systems into pixel-perfect, accessible web interfaces. The agency website reflects their standard for typography, rhythm, and interactive storytelling.',
    projectType: 'Agency & Portfolios',
    categories: ['Agency & Portfolios', 'Frontend'],
    status: 'published',
    featured: true,
    thumbnailImage: {
      url: '/projects/infolook.webp',
      alt: 'InfoLook UX Agency Portfolio',
      caption: 'Brand design for Sofistica, mobile app flows, and teamwork philosophy'
    },
    images: [
      { id: 'm-27', url: '/projects/infolook.webp', alt: 'InfoLook Agency Showcase', caption: 'Case study presentation and interactive design prototype previews', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
      backend: ['Node.js'],
      database: ['Headless CMS'],
      devops: ['Vercel']
    },
    client: 'InfoLook Agency',
    year: '2024 - 2025',
    myRole: 'Contract Frontend Developer',
    deliverables: ['Figma to Pixel-Perfect Code', 'Micro-Interactions & Video Modals', 'B2B Service Sliders', 'Teamwork Philosophy Layout'],
    keyFeatures: ['High-fidelity typography', 'Interactive case study tiles', 'Video modal previews', 'Zero layout shift'],
    liveUrl: 'https://infolook.net'
  },
  {
    id: 'proj-piroll',
    slug: 'piroll-design-development-studio',
    name: 'Piroll Design & Development Studio',
    tagline: 'Clean Scandinavian-inspired digital studio portfolio with interactive media showcases',
    shortDescription: 'Minimalist creative design studio portfolio featuring interactive work processes, photography galleries, and client review carousels.',
    longDescription: '### Architectural Overview\n\n**Piroll Design** embodies timeless Scandinavian minimalism. Features fluid project grids, client feedback carousels, and responsive inquiry submission forms.',
    projectType: 'Agency & Portfolios',
    categories: ['Agency & Portfolios'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/piroll.webp',
      alt: 'Piroll Design & Development Studio',
      caption: 'Minimalist studio layout, product gallery, and work process'
    },
    images: [
      { id: 'm-28', url: '/projects/piroll.webp', alt: 'Piroll Studio Portfolio', caption: 'Creative photography and design capabilities grid', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js'],
      database: ['PostgreSQL'],
      devops: ['Vercel']
    },
    client: 'Piroll Design, Inc.',
    year: '2023',
    myRole: 'Frontend Developer',
    deliverables: ['Minimalist Grid Layout', 'Skills Percentage Sliders', 'Photography Showcase', 'Contact Form Ingestion'],
    keyFeatures: ['Clean teal accents', 'Zero-clutter aesthetic', 'Client review sliders', 'Fast page loads'],
    liveUrl: 'https://pirolldesign.com'
  },
  {
    id: 'proj-usa-web',
    slug: 'usa-underwriters-auto-insurance-portal',
    name: 'USA Underwriters Auto Insurance',
    tagline: 'Instant automotive insurance quote & policy administration system with claims triage',
    shortDescription: 'Same-day automotive insurance underwriting portal with Michigan Catastrophic Claims Association (MCCA) refund tracker and policy services.',
    longDescription: '### Architectural Overview\n\n**USA Underwriters** provides rapid automotive insurance coverage with same-day policy validation. The portal features policyholder administration, claims filing, and MCCA statutory refund eligibility calculation.',
    projectType: 'Agency & Portfolios',
    categories: ['Agency & Portfolios', 'SaaS & ERP'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/usa-web.webp',
      alt: 'USA Underwriters Auto Insurance Portal',
      caption: 'Same-day auto insurance coverage, MCCA refund FAQ, and policyholder service'
    },
    images: [
      { id: 'm-29', url: '/projects/usa-web.webp', alt: 'USA Underwriters', caption: 'Claims administration and underwriting support directory', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'Insurance Underwriting API'],
      database: ['PostgreSQL'],
      devops: ['AWS', 'Docker']
    },
    client: 'USA Underwriters / Neutrix Systems',
    year: '2023 - 2024',
    myRole: 'Frontend Developer',
    deliverables: ['Policyholder Quote Funnel', 'MCCA Refund Information Section', 'Claims Triage Support Matrix', 'Mobile Responsive Layout'],
    keyFeatures: ['Red & navy brand authority', 'MCCA statutory refund guide', 'Customer service department routing', 'Accessible typography'],
    liveUrl: 'https://usaunderwriters.com'
  },
  {
    id: 'proj-wsin',
    slug: 'wsin-global-consultancy-network',
    name: 'WSIN Global Consultancy Network',
    tagline: 'International freelance consultancy & humanitarian development network portal',
    shortDescription: 'International development portal led by Md Jahedul Anwer, coordinating agricultural consultancies, HR solutions, and charitable aid programs.',
    longDescription: '### Architectural Overview\n\n**WSIN Global (Web Solution International Network)** delivers freelance development consultancies across 100+ countries. The platform highlights sustainable aquaculture, crab production, PMEAL humanitarian planning, and market linkages.',
    projectType: 'Agency & Portfolios',
    categories: ['Agency & Portfolios'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/wsin.webp',
      alt: 'WSIN Global Consultancy Network',
      caption: 'International consultancy services, agricultural support, and charity missions'
    },
    images: [
      { id: 'm-30', url: '/projects/wsin.webp', alt: 'WSIN Global Portal', caption: 'Consultancy services and humanitarian initiatives', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Express'],
      database: ['MongoDB'],
      devops: ['Vercel']
    },
    client: 'WSIN Global',
    year: '2023',
    myRole: 'Frontend Developer',
    deliverables: ['Services Grid (Writing, Digital Marketing, PMEAL Planning)', 'Sample Work Photo Gallery', 'Humanitarian Support Ledger', 'Inquiry Form'],
    keyFeatures: ['Extensive service taxonomy', 'Sample work photo gallery', 'Humanitarian mission transparency', 'Multi-channel contact options'],
    liveUrl: 'https://wsinglobal.com'
  },
  {
    id: 'proj-nazmul-avi',
    slug: 'nazmul-avi-culver-finance-portfolio',
    name: 'Nazmul Avi / Culver Financial Portfolio',
    tagline: 'Elegant personal brand portfolio & publication repository for financial commentators',
    shortDescription: 'Personal portfolio for financial commentator and writer Nazmul Avi featuring 1,465 publications, 3,965 articles, and media talks.',
    longDescription: '### Architectural Overview\n\nBuilt for **Nazmul Avi**, finance specialist, author, and economics blogger. The portfolio features verified metrics (1,465 publications, 3,965 articles), publication archives, and media contact channels.',
    projectType: 'Agency & Portfolios',
    categories: ['Agency & Portfolios'],
    status: 'published',
    featured: false,
    thumbnailImage: {
      url: '/projects/nazmul-avi.webp',
      alt: 'Nazmul Avi Culver Personal Portfolio',
      caption: 'Finance specialist profile, publication statistics, and article archive'
    },
    images: [
      { id: 'm-31', url: '/projects/nazmul-avi.webp', alt: 'Nazmul Avi Showcase', caption: 'Personal brand presentation and metrics counter', type: 'screenshot' }
    ],
    technologies: {
      frontend: ['React.js', 'Next.js', 'Tailwind CSS', 'Motion'],
      backend: ['Node.js'],
      database: ['PostgreSQL'],
      devops: ['Vercel']
    },
    client: 'Nazmul Avi (Culver)',
    year: '2024',
    myRole: 'Frontend Developer',
    deliverables: ['Author Biography Layout', 'Live Statistics Counter', 'Article Index', 'Social Channels Integration'],
    keyFeatures: ['Purple & cyan gradient header', 'Publication counter cards', 'Clean typography rhythm', 'Responsive mobile layout'],
    liveUrl: 'https://nazmulavi.dev'
  }
];

// Replace projects array with our enhanced, complete catalog
currentData.projects = newProjects;

fs.writeFileSync(dataFilePath, JSON.stringify(currentData, null, 2), 'utf8');
console.log('Successfully updated cms-data.json with', newProjects.length, 'projects and updated profile info!');
