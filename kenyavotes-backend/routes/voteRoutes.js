import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { castVote, getBillVotes, getUserVotes } from '../controllers/voteController.js';

const router = Router();

router.post('/', protect, castVote);
router.get('/:bill_id', getBillVotes);
router.get('/user/:user_id', getUserVotes);

export default router;
