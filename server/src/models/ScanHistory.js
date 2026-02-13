import mongoose from 'mongoose';

const scanHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    imageName: String,
    disease: String,
    confidence: Number,
    treatment: String,
    prevention: String
  },
  { timestamps: true }
);

export default mongoose.model('ScanHistory', scanHistorySchema);
