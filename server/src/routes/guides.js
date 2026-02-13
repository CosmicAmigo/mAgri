import express from 'express';

const router = express.Router();

const guides = [
  {
    type: 'crop',
    name: 'Maize',
    stages: ['Germination', 'Vegetative', 'Tasseling', 'Maturity'],
    schedule: 'Apply NPK at week 2 and top dress at week 6',
    care: 'Weed every 2 weeks, monitor fall armyworm'
  },
  {
    type: 'livestock',
    name: 'Dairy Cattle',
    stages: ['Calf', 'Heifer', 'Lactating'],
    schedule: 'Feed silage + concentrates morning/evening',
    care: 'Vaccinate quarterly, clean water always available'
  }
];

router.get('/', (req, res) => {
  const q = req.query.q?.toLowerCase();
  const filtered = q ? guides.filter((g) => g.name.toLowerCase().includes(q)) : guides;
  res.json(filtered);
});

export default router;
