import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import User from '../models/User.js';

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || '7d' });

export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password, national_id, role } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already in use' });

    const user = await User.create({ name, email, password, national_id, role });
    const token = signToken(user._id);
    res.status(201).json({ user: { ...user.toObject(), password: undefined }, token });
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await user.matchPassword(password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken(user._id);
    res.json({ user: { ...user.toObject(), password: undefined }, token });
  } catch (err) { next(err); }
};

export const verifyId = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.user._id, { verified: true }, { new: true });
    res.json({ message: 'ID verified (stubbed)', user });
  } catch (err) { next(err); }
};
