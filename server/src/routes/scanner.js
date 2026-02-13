import express from 'express';
import auth from '../middleware/auth.js';
import ScanHistory from '../models/ScanHistory.js';

const router = express.Router();

const diagnosisLibrary = [
  {
    disease: 'Leaf Blight',
    treatment: 'Apply copper fungicide every 7-10 days and improve spacing.',
    prevention: 'Use resistant varieties and avoid overhead irrigation.'
  },
  {
    disease: 'Mastitis (Livestock)',
    treatment: 'Isolate affected cow and consult vet for antibiotics.',
    prevention: 'Maintain udder hygiene and proper milking routine.'
  }
];

router.post('/analyze', auth, async (req, res) => {
  const { imageName = 'upload.jpg' } = req.body;
  const diagnosis = diagnosisLibrary[Math.floor(Math.random() * diagnosisLibrary.length)];
  const confidence = Number((0.72 + Math.random() * 0.24).toFixed(2));

  const record = await ScanHistory.create({ user: req.user.id, imageName, confidence, ...diagnosis });
  res.json(record);
});

router.get('/history', auth, async (req, res) => {
  const history = await ScanHistory.find({ user: req.user.id }).sort({ createdAt: -1 }).lean();
  res.json(history);
});

export default router;
