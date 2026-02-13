import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String },
    region: { type: String, required: true },
    farmSize: { type: Number, default: 1 },
    crops: [{ type: String }],
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
