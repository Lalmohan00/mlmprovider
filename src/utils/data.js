import {
  HiOutlineCubeTransparent,
  HiOutlineSquares2X2,
  HiOutlineRectangleGroup,
  HiOutlineSparkles,
  HiOutlineSquare3Stack3D,
  HiOutlineChartBar,
  HiOutlineCurrencyDollar,
  HiOutlineArrowTrendingUp,
  HiOutlineShoppingBag,
  HiOutlineCpuChip,
  HiOutlineArrowPath,
  HiOutlineCodeBracketSquare,
  HiOutlineDevicePhoneMobile,
  HiOutlineGlobeAlt,
  HiOutlineArrowsRightLeft,
  HiOutlineCreditCard,
  HiOutlineCloud,
  HiOutlineWrenchScrewdriver,
} from 'react-icons/hi2'

import {
  FiShield,
  FiZap,
  FiHeadphones,
  FiTrendingUp,
  FiSettings,
  FiLayers,
  FiTarget,
  FiAward,
  FiUsers,
  FiCreditCard,
} from 'react-icons/fi'

export const COMPANY = {
  name: 'SENZENSE CORPORATION',
  tagline: 'Next-Generation MLM Software',
  email: 'hello@SENZENSECORPORATION.dev',
  phone: '+1 (415) 555-0192',
  whatsapp: '7091102502',
  address: '548 Market St, San Francisco, CA 94104',
  social: {
    twitter: 'https://twitter.com',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    instagram: 'https://instagram.com',
  },
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Features', href: '#features' },
  { label: 'Process', href: '#process' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const STATS = [
  { value: 500, suffix: '+', label: 'Projects Delivered' },
  { value: 100, suffix: '+', label: 'Global Clients' },
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 99, suffix: '%', label: 'Client Satisfaction' },
]

export const SERVICES = [
  { icon: HiOutlineCubeTransparent, title: 'Binary MLM', desc: 'Left-right leg matching engine with carry-forward, flush-out and capping rules built for scale.' },
  { icon: HiOutlineSquares2X2, title: 'Matrix MLM', desc: 'Fixed-width forced-matrix plans with auto-spillover, level commissions and re-entry logic.' },
  { icon: HiOutlineRectangleGroup, title: 'Unilevel MLM', desc: 'Unlimited-depth downline with configurable level payouts, ranks and achievement bonuses.' },
  { icon: HiOutlineSparkles, title: 'Generation MLM', desc: 'Generation-based payouts with repurchase-linked rewards and leadership pools.' },
  { icon: HiOutlineSquare3Stack3D, title: 'Board MLM', desc: 'Revolving-board and shuffling-board plans with auto-promotion and split logic.' },
  { icon: HiOutlineChartBar, title: 'Investment MLM', desc: 'ROI-based investment plans with lock-in periods, daily returns and maturity payouts.' },
  { icon: HiOutlineCurrencyDollar, title: 'Crypto MLM', desc: 'Token-based plans, on-chain wallet integration and staking-style reward distribution.' },
  { icon: HiOutlineArrowTrendingUp, title: 'Forex MLM', desc: 'Forex trading-linked referral rewards, volume commissions and IB-style payout trees.' },
  { icon: HiOutlineShoppingBag, title: 'Ecommerce MLM', desc: 'Repurchase-driven stores with PV/BV, distributor shops and commission-on-purchase.' },
  { icon: HiOutlineCpuChip, title: 'Hybrid MLM', desc: 'Combine any two or more plans — binary + unilevel, matrix + generation — in one engine.' },
  { icon: HiOutlineArrowPath, title: 'Repurchase MLM', desc: 'Subscription and repurchase cycles with auto-ship, loyalty tiers and repeat rewards.' },
  { icon: HiOutlineCodeBracketSquare, title: 'Custom MLM Software', desc: 'Fully bespoke compensation engines designed around your unique business rules.' },
  { icon: HiOutlineDevicePhoneMobile, title: 'Mobile Apps', desc: 'Native-grade iOS & Android distributor apps with push, e-wallet and genealogy views.' },
  { icon: HiOutlineGlobeAlt, title: 'Website Development', desc: 'Conversion-optimized landing pages, replicator sites and distributor storefronts.' },
  { icon: HiOutlineArrowsRightLeft, title: 'API Integration', desc: 'REST & GraphQL APIs to connect CRM, ERP, exchanges and third-party platforms.' },
  { icon: HiOutlineCreditCard, title: 'Payment Gateway', desc: 'Stripe, Razorpay, Coinbase, PayPal and 20+ gateways with auto-payout routing.' },
  { icon: HiOutlineCloud, title: 'Cloud Hosting', desc: 'Auto-scaling, 99.99% uptime cloud infrastructure with global CDN and DDoS shield.' },
  { icon: HiOutlineWrenchScrewdriver, title: 'Maintenance & Support', desc: 'Lifetime technical support, security patches and feature upgrades — always on.' },
]

export const FEATURES = [
  { icon: FiLayers, title: 'Multi-Plan Engine', desc: 'Run Binary, Matrix, Unilevel, Generation and Hybrid plans from a single admin panel.' },
  { icon: FiUsers, title: 'Live Genealogy Tree', desc: 'Interactive visual downline with drag, zoom, search and real-time placement.' },
  { icon: FiShield, title: 'E-Wallet & Ledger', desc: 'Secure internal wallets with double-entry ledger, transfer, withdrawal and payout history.' },
  { icon: FiCreditCard, title: 'Auto Payouts', desc: 'One-click mass payouts to bank, UPI, crypto and wallets with threshold rules.' },
  { icon: FiZap, title: 'Rank & Bonus Engine', desc: 'Configurable ranks, achievements, fast-start bonuses and leadership pools.' },
  { icon: FiTarget, title: 'Repurchase System', desc: 'PV/BV tracking, autoship schedules and repeat-purchase reward cycles.' },
  { icon: FiTrendingUp, title: 'Real-Time Analytics', desc: 'Live dashboards for joins, sales, payouts, retention and network growth.' },
  { icon: FiSettings, title: 'White-Label Ready', desc: 'Your brand, your domain, your colors — fully white-labeled front and back office.' },
]

export const WHY_CHOOSE = [
  { icon: FiAward, title: '10+ Years Experience', desc: 'A decade of building MLM engines that handle millions of distributors.' },
  { icon: FiShield, title: 'Bank-Grade Security', desc: 'End-to-end encryption, 2FA, role-based access and audit logs by default.' },
  { icon: FiLayers, title: 'Infinite Scalability', desc: 'Cloud-native architecture that scales from 100 to 10 million users without rewrites.' },
  { icon: FiHeadphones, title: '24×7 Support', desc: 'Dedicated success engineers on call around the clock, every day of the year.' },
  { icon: FiZap, title: 'Fast Delivery', desc: 'MVP in 2 weeks, full launch in 6 — without cutting corners on quality.' },
  { icon: FiSettings, title: 'Custom Solutions', desc: 'Every plan, every rule, every workflow — tailored to your exact business logic.' },
]

export const PROCESS = [
  { step: '01', title: 'Requirement', desc: 'Deep-dive workshops to map your plan rules, compliance needs and growth targets.' },
  { step: '02', title: 'Design', desc: 'Wireframes, UI system and interactive prototypes validated with your team.' },
  { step: '03', title: 'Development', desc: 'Agile sprints with weekly demos, CI/CD and automated test coverage.' },
  { step: '04', title: 'Testing', desc: 'Load, security, UAT and compliance testing across devices and regions.' },
  { step: '05', title: 'Deployment', desc: 'Zero-downtime cloud rollout with monitoring, backups and rollback plan.' },
  { step: '06', title: 'Support', desc: 'Lifetime maintenance, feature upgrades and a dedicated success engineer.' },
]

export const PORTFOLIO = [
  { title: 'Zenith Health Network', category: 'Binary', img: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg' },
  { title: 'CryptoVault Club', category: 'Crypto', img: 'https://images.pexels.com/photos/7432658/pexels-photo-7432658.jpeg' },
  { title: 'GreenLeaf Direct', category: 'Unilevel', img: 'https://images.pexels.com/photos/4226219/pexels-photo-4226219.jpeg' },
  { title: 'PrimeFX Partners', category: 'Forex', img: 'https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg' },
  { title: 'ShopSphere Mall', category: 'Ecommerce', img: 'https://images.pexels.com/photos/5077047/pexels-photo-5077047.jpeg' },
  { title: 'Matrix Growth Co', category: 'Matrix', img: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg' },
  { title: 'Nova Investment', category: 'Investment', img: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg' },
  { title: 'Hybrid Hub', category: 'Hybrid', img: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg' },
]

export const PORTFOLIO_FILTERS = ['All', 'Binary', 'Matrix', 'Unilevel', 'Crypto', 'Forex', 'Ecommerce', 'Investment', 'Hybrid']

export const TESTIMONIALS = [
  { name: 'Daniel Reyes', role: 'CEO, Zenith Health Network', text: 'SENZENSE CORPORATION rebuilt our binary engine in 6 weeks. We onboarded 200k distributors without a single payout error. The platform just works.', img: 'https://images.pexels.com/photos/220617/pexels-photo-220617.jpeg' },
  { name: 'Aisha Khan', role: 'Founder, CryptoVault Club', text: 'The crypto MLM module handled our token sale and staking payouts flawlessly. Their team understands blockchain deeply.', img: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg' },
  { name: 'Marcus Lee', role: 'Director, PrimeFX Partners', text: 'Forex-linked commissions were a nightmare before SENZENSE CORPORATION. Now our IB tree calculates volume rebates automatically. Game changer.', img: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg' },
  { name: 'Sofia Martinez', role: 'COO, GreenLeaf Direct', text: 'The unilevel plan with repurchase rewards doubled our repeat sales. The admin panel is the cleanest I have ever used.', img: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
  { name: 'James Okoro', role: 'CTO, Nova Investment', text: 'ROI investment plans with daily payouts — SENZENSE CORPORATION delivered with bank-grade security and full audit trails. Outstanding.', img: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg' },
  { name: 'Priya Nair', role: 'GM, ShopSphere Mall', text: 'Our ecommerce MLM store processes 50k orders a day with PV/BV auto-calculation. SENZENSE CORPORATION scaled with us effortlessly.', img: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg' },
]

export const PRICING = [
  {
    name: 'Starter',
    price: 499,
    period: '/month',
    tagline: 'For new networks launching their first plan.',
    features: ['1 MLM Plan', 'Up to 5,000 users', 'E-wallet & payouts', 'Admin + User panel', '2 payment gateways', 'Email support'],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    price: 1490,
    period: '/month',
    tagline: 'For scaling networks with multiple plans.',
    features: ['3 MLM Plans (Hybrid)', 'Up to 100,000 users', 'Advanced e-wallet & ledger', 'Mobile apps (iOS + Android)', '5+ payment gateways', 'Real-time analytics', 'Priority 24×7 support'],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    tagline: 'For large networks with custom needs.',
    features: ['Unlimited MLM Plans', 'Unlimited users', 'Custom compensation engine', 'White-label + custom domain', 'All gateways + crypto', 'Dedicated success engineer', 'On-prem / private cloud', 'Lifetime support & upgrades'],
    cta: 'Talk to Sales',
    popular: false,
  },
]

export const FAQS = [
  { q: 'Which MLM plans does SENZENSE CORPORATION support?', a: 'Binary, Matrix, Unilevel, Generation, Board, Investment, Crypto, Forex, Ecommerce, Hybrid and Repurchase plans — plus fully custom compensation engines built around your rules.' },
  { q: 'How fast can we launch?', a: 'Most clients go live in 4–6 weeks. A configured MVP with one plan can be ready in as little as 2 weeks using our pre-built modules.' },
  { q: 'Is the platform secure and compliant?', a: 'Yes. We implement end-to-end encryption, 2FA, role-based access control, full audit logs and PCI-DSS-aligned payment handling. We also adapt to regional compliance needs.' },
  { q: 'Can we customize the compensation plan?', a: 'Absolutely. Every rank, bonus, level, capping, carry-forward and payout rule is configurable. For unique logic, our team builds a custom engine tailored to your business.' },
  { q: 'Do you provide mobile apps?', a: 'Yes — native-grade iOS and Android distributor apps with push notifications, e-wallet, genealogy views and in-app purchases, all white-labeled with your brand.' },
  { q: 'What payment gateways are supported?', a: 'Stripe, Razorpay, PayPal, Coinbase, and 20+ regional gateways, with automated one-click mass payouts to bank, UPI, crypto and internal wallets.' },
  { q: 'Do you offer lifetime support?', a: 'Every plan includes ongoing maintenance, security patches and feature upgrades. Enterprise clients get a dedicated success engineer available 24×7.' },
  { q: 'Can we migrate from our existing system?', a: 'Yes. We have migrated dozens of networks from legacy platforms with zero data loss — including users, downlines, wallets and payout history.' },
]

export const TRUSTED_LOGOS = [
  'Zenith', 'CryptoVault', 'PrimeFX', 'GreenLeaf', 'ShopSphere', 'Nova', 'Matrix Co', 'Hybrid Hub',
]
