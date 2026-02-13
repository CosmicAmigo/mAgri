import express from 'express';

const router = express.Router();

router.get('/forecast', async (req, res) => {
  const { lat = -1.286389, lon = 36.817223 } = req.query;
  const api = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&current=temperature_2m,wind_speed_10m&timezone=auto`;
  const weather = await fetch(api).then((r) => r.json());

  const advisory = weather.daily.precipitation_probability_max[0] > 70
    ? 'High rain chance: prioritize drainage and delay spraying.'
    : 'Favorable weather: continue planting and monitor soil moisture.';

  const severeAlert = weather.current.wind_speed_10m > 35 ? 'Severe wind alert: secure seedlings and sheds.' : null;
  res.json({ ...weather, advisory, severeAlert, refreshedAt: new Date() });
});

router.get('/pest-alerts', async (req, res) => {
  const { lat = -1.286389, lon = 36.817223 } = req.query;
  const api = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,precipitation_probability_max&timezone=auto`;
  const weather = await fetch(api).then((r) => r.json());

  const maxTemp = weather.daily.temperature_2m_max[0];
  const rain = weather.daily.precipitation_probability_max[0];

  const risk = maxTemp > 28 && rain > 55
    ? { pest: 'Fall Armyworm', level: 'High', action: 'Scout twice weekly and use approved biopesticides.' }
    : { pest: 'Aphids', level: 'Moderate', action: 'Use neem spray and remove heavily infested leaves.' };

  res.json({ alerts: [risk], refreshedAt: new Date() });
});

export default router;
