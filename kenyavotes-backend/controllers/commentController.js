import Comment from '../models/Comment.js';

export const addComment = async (req, res, next) => {
  try {
    const { bill_id, comment } = req.body;
    if (!bill_id || !comment) return res.status(400).json({ message: 'bill_id and comment are required' });

    const newComment = await Comment.create({ bill_id, user_id: req.user._id, comment });

    req.io.emit(`bill:${bill_id}:new_comment`, newComment);

    res.status(201).json(newComment);
  } catch (err) { next(err); }
};

export const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ bill_id: req.params.bill_id }).populate('user_id', 'name');
    res.json(comments);
  } catch (err) { next(err); }
};

export const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    const isOwnerOrAdmin = comment.user_id.toString() === req.user._id.toString() || req.user.role === 'admin';
    if (!isOwnerOrAdmin) return res.status(403).json({ message: 'Forbidden' });
    await comment.deleteOne();
    res.json({ message: 'Comment deleted' });
  } catch (err) { next(err); }
};
