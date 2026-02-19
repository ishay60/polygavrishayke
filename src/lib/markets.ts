export type Market = {
  id: string;
  question: string;
  category: string;
  yesPrice: number; // 0-100
  volume: number;
  liquidity: number;
  createdAt: number;
  closesAt: number;
  history: { time: number; price: number }[];
  trending: boolean;
  change24h: number; // percentage point change in last 24h
};

export const CATEGORIES = [
  "Physics",
  "Social",
  "Cosmic",
  "Biological",
  "Philosophical",
  "Financial",
  "Culinary",
  "Sports",
  "Random",
  "Science",
];

export const SEED_MARKETS: Omit<Market, "history" | "change24h">[] = [
  {
    id: "m1",
    question: "Will a random telephone call hit someone's head today?",
    category: "Physics",
    yesPrice: 3,
    volume: 142069,
    liquidity: 88420,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 5,
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 30,
    trending: true,
  },
  {
    id: "m2",
    question: "Is the next person to open the fridge also thinking about their ex?",
    category: "Social",
    yesPrice: 67,
    volume: 55312,
    liquidity: 31020,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 7,
    trending: true,
  },
  {
    id: "m3",
    question: "Will a pigeon deliberately make eye contact with me tomorrow?",
    category: "Biological",
    yesPrice: 42,
    volume: 88100,
    liquidity: 44200,
    createdAt: Date.now() - 1000 * 60 * 60 * 12,
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 14,
    trending: false,
  },
  {
    id: "m4",
    question: "Does the universe have a headache right now?",
    category: "Cosmic",
    yesPrice: 51,
    volume: 210000,
    liquidity: 105000,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 10,
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 365,
    trending: true,
  },
  {
    id: "m5",
    question: "Will someone, somewhere, accidentally say 'you too' to a waiter who says 'enjoy your meal'?",
    category: "Social",
    yesPrice: 99,
    volume: 420690,
    liquidity: 210345,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 1,
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 1,
    trending: true,
  },
  {
    id: "m6",
    question: "Is there currently a dog dreaming about chasing something?",
    category: "Biological",
    yesPrice: 94,
    volume: 321000,
    liquidity: 160500,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 90,
    trending: false,
  },
  {
    id: "m7",
    question: "Will someone stub their toe and blame a ghost?",
    category: "Philosophical",
    yesPrice: 18,
    volume: 66600,
    liquidity: 33300,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 6,
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 60,
    trending: false,
  },
  {
    id: "m8",
    question: "Does the average spreadsheet cell feel lonely?",
    category: "Philosophical",
    yesPrice: 35,
    volume: 44200,
    liquidity: 22100,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 4,
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 45,
    trending: false,
  },
  {
    id: "m9",
    question: "Will Bitcoin be up or down in the next 10 minutes?",
    category: "Financial",
    yesPrice: 50,
    volume: 9999999,
    liquidity: 4999999,
    createdAt: Date.now() - 1000 * 60 * 10,
    closesAt: Date.now() + 1000 * 60 * 10,
    trending: true,
  },
  {
    id: "m10",
    question: "Is someone right now eating cereal with orange juice instead of milk?",
    category: "Culinary",
    yesPrice: 8,
    volume: 111111,
    liquidity: 55555,
    createdAt: Date.now() - 1000 * 60 * 60 * 8,
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 30,
    trending: false,
  },
  {
    id: "m11",
    question: "Will a cat knock something off a table in the next 5 minutes?",
    category: "Biological",
    yesPrice: 97,
    volume: 777777,
    liquidity: 388888,
    createdAt: Date.now() - 1000 * 60 * 60 * 1,
    closesAt: Date.now() + 1000 * 60 * 5,
    trending: true,
  },
  {
    id: "m12",
    question: "Does my code have a bug I haven't discovered yet?",
    category: "Science",
    yesPrice: 100,
    volume: 1337420,
    liquidity: 668710,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 7,
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 365,
    trending: true,
  },
];

export function generateHistory(
  basePrice: number,
  points = 100
): { time: number; price: number }[] {
  const now = Date.now();
  const history: { time: number; price: number }[] = [];
  let price = basePrice + (Math.random() - 0.5) * 40;
  price = Math.max(1, Math.min(99, price));

  for (let i = points; i >= 0; i--) {
    const delta = (Math.random() - 0.48) * 4;
    price = Math.max(1, Math.min(99, price + delta));
    history.push({
      time: now - i * 1000 * 60 * 60 * 2,
      price: Math.round(price * 10) / 10,
    });
  }
  history[history.length - 1].price = basePrice;
  return history;
}

export function tickMarket(market: Market): Market {
  const bigJump = Math.random() < 0.05;
  const delta = bigJump
    ? (Math.random() - 0.5) * 20
    : (Math.random() - 0.49) * 2;

  const newPrice = Math.max(1, Math.min(99, market.yesPrice + delta));
  const rounded = Math.round(newPrice * 10) / 10;

  const newHistory = [
    ...market.history.slice(-199),
    { time: Date.now(), price: rounded },
  ];

  const prev24 =
    newHistory[Math.max(0, newHistory.length - 12)]?.price ?? rounded;

  return {
    ...market,
    yesPrice: rounded,
    history: newHistory,
    change24h: Math.round((rounded - prev24) * 10) / 10,
    volume: market.volume + Math.floor(Math.random() * 5000),
  };
}

export function formatVolume(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
}
