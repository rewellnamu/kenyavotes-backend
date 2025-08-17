import mongoose from 'mongoose';

const voteSchema = new mongoose.Schema(
  {
    bill_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill', required: true, index: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    vote: { type: String, enum: ['yes', 'no', 'abstain'], required: true }
  },
  { timestamps: true }
);

voteSchema.index({ bill_id: 1, user_id: 1 }, { unique: true });

export default mongoose.model('Vote', voteSchema);
