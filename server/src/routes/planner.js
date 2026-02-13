import express from 'express';

const router = express.Router();

router.post('/forecast', async (req, res) => {
  const { farmSize = 1, region = 'General', season = 'Long rains' } = req.body;

  const crops = season.toLowerCase().includes('rain') ? ['Maize', 'Beans', 'Sorghum'] : ['Millet', 'Cassava', 'Cowpeas'];
  const estYield = Number((farmSize * 1.9).toFixed(1));
  const avgPrice = 47000;
  const profit = Math.round(estYield * avgPrice * 0.35);

  res.json({
    region,
    season,
    recommendedCrops: crops,
    estimatedYieldTons: estYield,
    projectedProfitKes: profit,
    tips: 'Intercrop legumes to improve soil fertility and diversify market risk.'
  });
});

export default router;
