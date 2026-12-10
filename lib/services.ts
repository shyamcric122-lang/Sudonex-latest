import type { LucideIcon } from 'lucide-react';
import {
  Gamepad2,
  Dice5,
  Trophy,
  Plug,
  Palette,
  Wrench,
  Rocket,
} from 'lucide-react';

export interface ServiceItem {
  path: string;
  title: string;
  /** Short line for grid cards */
  summary: string;
  tag: string;
  headline: string;
  /** Longer line for detail rows */
  description: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
}

export const SERVICES: ServiceItem[] = [
  {
    path: '/casino-app-development/',
    title: 'Casino App Development',
    summary: 'iOS, Android & web casino apps with backend, payments, RNG and licensing.',
    tag: 'Casino Platforms',
    headline: 'Licensed casino apps. Real-money ready.',
    description:
      'Full-stack casino platforms with player accounts, payments, RNG integration, and licensing workflows — built for MGA, UKGC, and multi-jurisdiction operators.',
    image: '/services/casino.webp',
    imageAlt: 'Mobile casino app with cards, chips, and roulette',
    icon: Gamepad2,
  },
  {
    path: '/slot-game-development/',
    title: 'Slot Game Development',
    summary: 'Custom slots, HTML5 / Unity engines, jackpot systems, math & RNG certification.',
    tag: 'Game Studio',
    headline: 'Custom slots. Certified math. Shipped fast.',
    description:
      'HTML5 and Unity slot titles with RTP modelling, volatility tuning, bonus mechanics, and GLI-ready RNG — from concept to aggregator-ready delivery.',
    image: '/services/slots.webp',
    imageAlt: 'Jackpot slot machine with sevens, coins, and casino chips',
    icon: Dice5,
  },
  {
    path: '/sports-exchange-development/',
    title: 'Sports Exchange',
    summary: 'Peer-to-peer betting platforms, real-time odds, matching engines, liquidity tools.',
    tag: 'Sports Exchange',
    headline: 'Peer-to-peer markets. Zero book risk.',
    description:
      'Exchange architecture with matching engines, live odds feeds, liquidity tools, and commission-based revenue — no traditional book liability.',
    image: '/services/sports.webp',
    imageAlt: 'Sports exchange platform on laptop and mobile with cricket and stadium gear',
    icon: Trophy,
  },
  {
    path: '/igaming-api-integration/',
    title: 'API Integration',
    summary: 'Payment gateways, KYC/AML, game aggregators, crypto wallets — connected cleanly.',
    tag: 'Integrations',
    headline: 'Payments, KYC, games — one clean stack.',
    description:
      'Payment gateways, KYC/AML, game aggregators, sports data, and crypto wallets — integrated with observability, security, and operator-grade SLAs.',
    image: '/services/api.webp',
    imageAlt: 'API integration diagram linking developer app to casino and sports platform',
    icon: Plug,
  },
  {
    path: '/igaming-ui-ux-design/',
    title: 'UI / UX Design',
    summary: 'Casino lobby, sportsbook UI, conversion-tuned wireframes & player journeys.',
    tag: 'Product Design',
    headline: 'Lobbies players trust. Flows that convert.',
    description:
      'Casino lobbies, sportsbook layouts, onboarding, and responsible-gaming UX — wireframes and UI tuned for retention and regulatory clarity.',
    image: '/services/design.webp',
    imageAlt: 'Premium dark-mode casino app UI screens for lobby, slots, and wallet',
    icon: Palette,
  },
  {
    path: '/igaming-maintenance-debugging/',
    title: 'Maintenance & Debugging',
    summary: '24/7 monitoring, performance tuning, security audits, bug fixing.',
    tag: 'Managed Ops',
    headline: 'Uptime when handle spikes. Fixes before players notice.',
    description:
      '24/7 monitoring, incident response, performance tuning, security patches, and compliance-ready change management for live platforms.',
    image: '/services/maintenance.webp',
    imageAlt: 'System health dashboard for maintenance, monitoring, and debugging',
    icon: Wrench,
  },
  {
    path: '/igaming-mvp-consultancy/',
    title: 'MVP Consultancy',
    summary: 'From idea to funded MVP in 8–12 weeks. MVP-to-scale roadmaps for startups.',
    tag: 'Startup Launch',
    headline: 'From pitch deck to funded MVP in weeks.',
    description:
      'Scope, compliance roadmap, and a production-grade MVP in 8–12 weeks — validate with investors and operators before full-scale build.',
    image: '/services/mvp.webp',
    imageAlt: 'Team discussing casino and slot game MVP scope, features, and tech stack',
    icon: Rocket,
  },
];
