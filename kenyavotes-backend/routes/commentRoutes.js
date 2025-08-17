import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { addComment, getComments, deleteComment } from '../controllers/commentController.js';

const router = Router();

router.post('/', protect, addComment);
router.get('/:bill_id', getComments);
router.delete('/:id', protect, deleteComment);

export default router;
