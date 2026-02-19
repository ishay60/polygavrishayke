/**
 * Single source of truth for market state.
 * - Lives in Node.js module cache (shared across all API routes in same process).
 * - Persists custom markets to data/markets.json so they survive restarts.
 * - Seed markets are regenerated on startup but custom ones are loaded from disk.
 */

import fs from "fs";
import path from "path";
import {
  Market,
  SEED_MARKETS,
  generateHistory,
  tickMarket,
} from "./markets";

const DATA_FILE = path.join(process.cwd(), "data", "markets.json");

// The live in-memory store (one instance per Node process)
let liveMarkets: Market[] | null = null;
let lastTickAt = 0;

// ── persistence ──────────────────────────────────────────────────────────────

function loadCustomFromDisk(): Market[] {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Market[];
  } catch {
    return [];
  }
}

function saveCustomToDisk(markets: Market[]) {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    // Only persist non-seed markets
    const custom = markets.filter((m) => m.id.startsWith("custom-"));
    fs.writeFileSync(DATA_FILE, JSON.stringify(custom, null, 2), "utf-8");
  } catch {
    // non-fatal
  }
}

// ── init ─────────────────────────────────────────────────────────────────────

function buildSeedMarkets(): Market[] {
  return SEED_MARKETS.map((m) => {
    const history = generateHistory(m.yesPrice);
    const prev = history[Math.max(0, history.length - 12)]?.price ?? m.yesPrice;
    return {
      ...m,
      history,
      change24h: Math.round((m.yesPrice - prev) * 10) / 10,
    };
  });
}

function ensureInit() {
  if (liveMarkets) return;
  const seeds = buildSeedMarkets();
  const custom = loadCustomFromDisk();
  liveMarkets = [...seeds, ...custom];
}

// ── public API ───────────────────────────────────────────────────────────────

export function getAll(): Market[] {
  ensureInit();
  return liveMarkets!;
}

export function getById(id: string): Market | undefined {
  ensureInit();
  return liveMarkets!.find((m) => m.id === id);
}

export function tickAll(): Market[] {
  ensureInit();
  const now = Date.now();
  if (now - lastTickAt > 600) {
    liveMarkets = liveMarkets!.map(tickMarket);
    lastTickAt = now;
  }
  return liveMarkets!;
}

export function createMarket(question: string, category: string): Market {
  ensureInit();
  const basePrice = Math.floor(Math.random() * 85) + 5;
  const history = generateHistory(basePrice);
  const prev = history[Math.max(0, history.length - 12)]?.price ?? basePrice;

  const market: Market = {
    id: `custom-${Date.now()}`,
    question,
    category,
    yesPrice: basePrice,
    volume: Math.floor(Math.random() * 100_000),
    liquidity: Math.floor(Math.random() * 50_000),
    createdAt: Date.now(),
    closesAt: Date.now() + 1000 * 60 * 60 * 24 * 30,
    history,
    trending: Math.random() > 0.7,
    change24h: Math.round((basePrice - prev) * 10) / 10,
  };

  liveMarkets!.push(market);
  saveCustomToDisk(liveMarkets!); // persist immediately
  return market;
}
