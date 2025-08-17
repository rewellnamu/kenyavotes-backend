import { Router } from 'express';
import { body } from 'express-validator';
import { listBills, getBill, createBill, updateBill, deleteBill } from '../controllers/billController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = Router();

router.get('/', listBills);
router.get('/:id', getBill);

router.post(
  '/',
  protect,
  authorize('mp', 'admin'),
  body('title').notEmpty(),
  body('description').isLength({ min: 20 }),
  createBill
);

router.put('/:id', protect, authorize('mp', 'admin'), updateBill);
router.delete('/:id', protect, authorize('admin'), deleteBill);

export default router;
