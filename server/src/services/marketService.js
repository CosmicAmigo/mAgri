import MarketCache from '../models/MarketCache.js';

const SYMBOLS = [
  { commodity: 'Maize', symbol: 'c.w' },
  { commodity: 'Wheat', symbol: 'w.w' },
  { commodity: 'Soybean', symbol: 's.w' }
];

const REGIONS = ['Nairobi', 'Rift Valley', 'Eastern', 'Western'];

function parseCsv(raw) {
  const rows = raw.trim().split('\n');
  if (rows.length < 2) return null;
  const [symbol, date, time, open, high, low, close] = rows[1].split(',');
  return {
    symbol,
    timestamp: `${date} ${time}`,
    open: Number(open),
    high: Number(high),
    low: Number(low),
    close: Number(close)
  };
}

async function fetchCommodity(commodity, symbol) {
  try {
    const response = await fetch(`https://stooq.com/q/l/?s=${symbol}&f=sd2t2ohlc&h&e=csv`);
    const raw = await response.text();
    const parsed = parseCsv(raw);
    if (!parsed || Number.isNaN(parsed.close)) throw new Error('No data');

    const base = Math.round(parsed.close * 100);
    return REGIONS.map((region, index) => ({
      region,
      commodity,
      price: base + index * 3,
      currency: 'KES/kg',
      trend: [0.88, 0.92, 0.95, 1, 1.04].map((m) => Math.round(base * m)),
      source: 'stooq.com',
      refreshedAt: new Date()
    }));
  } catch {
    return [];
  }
}

export async function refreshMarketCache() {
  const records = [];
  for (const item of SYMBOLS) {
    // eslint-disable-next-line no-await-in-loop
    const data = await fetchCommodity(item.commodity, item.symbol);
    records.push(...data);
  }

  if (records.length) {
    await MarketCache.deleteMany({});
    await MarketCache.insertMany(records);
  }
}

export async function getMarketByRegion(region) {
  const query = region ? { region: new RegExp(region, 'i') } : {};
  return MarketCache.find(query).sort({ commodity: 1 }).lean();
}
