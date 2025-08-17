import Notification from '../models/Notification.js';

export const getMyNotifications = async (req, res, next) => {
  try {
    const notes = await Notification.find({ user_id: req.user._id }).sort('-createdAt');
    res.json(notes);
  } catch (err) { next(err); }
};

export const markRead = async (req, res, next) => {
  try {
    const note = await Notification.findOneAndUpdate(
      { _id: req.params.id, user_id: req.user._id },
      { read: true },
      { new: true }
    );
    if (!note) return res.status(404).json({ message: 'Notification not found' });
    res.json(note);
  } catch (err) { next(err); }
};
