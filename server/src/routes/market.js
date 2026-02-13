import express from 'express';
import { getMarketByRegion, refreshMarketCache } from '../services/marketService.js';

const router = express.Router();

router.get('/prices', async (req, res) => {
  const data = await getMarketByRegion(req.query.region);
  res.json({ data, refreshedAt: data[0]?.refreshedAt || null });
});

router.post('/refresh', async (_req, res) => {
  await refreshMarketCache();
  res.json({ message: 'Market prices refreshed' });
});

export default router;
