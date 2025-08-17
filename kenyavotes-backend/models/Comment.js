import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    bill_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill', required: true, index: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    comment: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('Comment', commentSchema);
