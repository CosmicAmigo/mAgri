import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    from: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    to: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    body: String,
    offerAmount: Number,
    orderStatus: {
      type: String,
      enum: ['pending', 'accepted', 'in_transit', 'delivered', 'none'],
      default: 'none'
    },
    read: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Message', messageSchema);
