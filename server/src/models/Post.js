import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String
  },
  { timestamps: true }
);

const postSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    title: String,
    produce: String,
    quantity: String,
    price: Number,
    region: String,
    description: String,
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments: [commentSchema],
    status: { type: String, enum: ['open', 'negotiating', 'sold'], default: 'open' }
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);
