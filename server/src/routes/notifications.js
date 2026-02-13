import express from 'express';
import auth from '../middleware/auth.js';
import Message from '../models/Message.js';
import { getMarketByRegion } from '../services/marketService.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
  const unreadMessages = await Message.countDocuments({ to: req.user.id, read: false });
  const market = await getMarketByRegion(req.user.region);

  const notifications = [
    { type: 'message', text: `You have ${unreadMessages} unread messages.` },
    ...market.slice(0, 2).map((m) => ({ type: 'price', text: `${m.commodity} in ${m.region} is ${m.price} ${m.currency}` }))
  ];

  res.json(notifications);
});

export default router;
