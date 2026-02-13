import mongoose from 'mongoose';

const marketCacheSchema = new mongoose.Schema(
  {
    region: { type: String, index: true },
    commodity: String,
    price: Number,
    currency: { type: String, default: 'USD' },
    trend: [Number],
    source: String,
    refreshedAt: Date
  },
  { timestamps: true }
);

export default mongoose.model('MarketCache', marketCacheSchema);
