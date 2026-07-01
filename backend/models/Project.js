import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    image: String,
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    technologies: [{ type: String, trim: true }],
    githubUrl: String,
    liveUrl: String,
    category: { type: String, default: 'Web App', trim: true },
    featured: { type: Boolean, default: false },
    date: Date
  },
  { timestamps: true }
);

projectSchema.index({ title: 'text', description: 'text', technologies: 'text', category: 'text' });

export default mongoose.model('Project', projectSchema);
