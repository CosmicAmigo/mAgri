import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import mongoose from 'mongoose';
import cron from 'node-cron';

import authRoutes from './routes/auth.js';
import guideRoutes from './routes/guides.js';
import weatherRoutes from './routes/weather.js';
import marketRoutes from './routes/market.js';
import scanRoutes from './routes/scanner.js';
import communityRoutes from './routes/community.js';
import plannerRoutes from './routes/planner.js';
import notificationRoutes from './routes/notifications.js';
import { refreshMarketCache } from './services/marketService.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'Shamba Smart API' }));
app.use('/api/auth', authRoutes);
app.use('/api/guides', guideRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/scanner', scanRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/planner', plannerRoutes);
app.use('/api/notifications', notificationRoutes);

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/shamba-smart';

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('MongoDB connected');
    await refreshMarketCache();
    cron.schedule('0 6 * * *', refreshMarketCache);

    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  })
  .catch((err) => {
    console.error('Database connection failed', err.message);
    process.exit(1);
  });
