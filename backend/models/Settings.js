import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    siteTitle: { type: String, default: 'Dynamic Portfolio' },
    theme: { type: String, enum: ['dark', 'light'], default: 'dark' },
    seoDescription: String,
    openGraphImage: String
  },
  { timestamps: true }
);

export default mongoose.model('Settings', settingsSchema);
