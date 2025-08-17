import { Router } from 'express';
import { body } from 'express-validator';
import { register, login, verifyId } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post(
  '/register',
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  register
);

router.post('/login', login);
router.post('/verify-id', protect, verifyId);

export default router;
