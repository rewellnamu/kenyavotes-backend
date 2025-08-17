import Vote from '../models/Vote.js';

export const castVote = async (req, res, next) => {
  try {
    const { bill_id, vote } = req.body;
    if (!bill_id || !vote) return res.status(400).json({ message: 'bill_id and vote are required' });

    const upserted = await Vote.findOneAndUpdate(
      { bill_id, user_id: req.user._id },
      { vote },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    req.io.emit(`bill:${bill_id}:vote_update`, { bill_id });

    res.status(201).json(upserted);
  } catch (err) { next(err); }
};

export const getBillVotes = async (req, res, next) => {
  try {
    const { bill_id } = req.params;
    const votes = await Vote.find({ bill_id });
    const tally = votes.reduce((acc, v) => { acc[v.vote] = (acc[v.vote] || 0) + 1; return acc; }, {});
    res.json({ count: votes.length, tally, votes });
  } catch (err) { next(err); }
};

export const getUserVotes = async (req, res, next) => {
  try {
    const votes = await Vote.find({ user_id: req.params.user_id });
    res.json(votes);
  } catch (err) { next(err); }
};
