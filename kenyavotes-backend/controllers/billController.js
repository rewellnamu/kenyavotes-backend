import { validationResult } from 'express-validator';
import Bill from '../models/Bill.js';
import Notification from '../models/Notification.js';
import { generateSummary } from '../utils/ai.js';

export const listBills = async (req, res, next) => {
  try {
    const { status, category, q } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (q) filter.title = { $regex: q, $options: 'i' };

    const bills = await Bill.find(filter).populate('proposed_by', 'name role');
    res.json(bills);
  } catch (err) { next(err); }
};

export const getBill = async (req, res, next) => {
  try {
    const bill = await Bill.findById(req.params.id).populate('proposed_by', 'name role');
    if (!bill) return res.status(404).json({ message: 'Bill not found' });
    res.json(bill);
  } catch (err) { next(err); }
};

export const createBill = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const payload = { ...req.body, proposed_by: req.user._id };
    if (!payload.ai_summary && payload.description) {
      payload.ai_summary = await generateSummary(payload.description);
    }
    const bill = await Bill.create(payload);

    await Notification.create({ user_id: req.user._id, message: `Bill created: ${bill.title}` });

    res.status(201).json(bill);
  } catch (err) { next(err); }
};

export const updateBill = async (req, res, next) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (!bill) return res.status(404).json({ message: 'Bill not found' });

    const isOwnerOrAdmin = bill.proposed_by.toString() === req.user._id.toString() || req.user.role === 'admin';
    if (!isOwnerOrAdmin) return res.status(403).json({ message: 'Forbidden' });

    const updates = req.body;
    if (updates.description && !updates.ai_summary) {
      updates.ai_summary = await generateSummary(updates.description);
    }

    const updated = await Bill.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json(updated);
  } catch (err) { next(err); }
};

export const deleteBill = async (req, res, next) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (!bill) return res.status(404).json({ message: 'Bill not found' });
    await bill.deleteOne();
    res.json({ message: 'Bill deleted' });
  } catch (err) { next(err); }
};
