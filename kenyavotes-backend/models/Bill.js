import mongoose from 'mongoose';

const billSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: ['Economic', 'Health', 'Education', 'Environment', 'Security', 'Other'], default: 'Other' },
    status: { type: String, enum: ['discussion', 'voting', 'passed', 'rejected'], default: 'discussion', index: true },
    proposed_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    ai_summary: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model('Bill', billSchema);
