import mongoose from 'mongoose';

const listItem = { type: String, trim: true };

const profileSchema = new mongoose.Schema(
  {
    photo: String,
    name: { type: String, required: true, trim: true },
    title: String,
    degree: String,
    college: String,
    department: String,
    cgpa: String,
    shortIntro: String,
    about: String,
    careerObjective: String,
    education: [
      {
        institution: String,
        degree: String,
        period: String,
        score: String
      }
    ],
    experience: [
      {
        role: String,
        organization: String,
        period: String,
        description: String
      }
    ],
    achievements: [listItem],
    languages: [listItem],
    interests: [listItem],
    github: String,
    linkedin: String,
    email: String,
    phone: String,
    address: String,
    portfolioUrl: String
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
