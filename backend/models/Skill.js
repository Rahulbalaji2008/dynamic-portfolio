import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    icon: { type: String, default: 'Code' },
    category: { type: String, required: true, trim: true },
    percentage: { type: Number, min: 0, max: 100, default: 70 }
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
