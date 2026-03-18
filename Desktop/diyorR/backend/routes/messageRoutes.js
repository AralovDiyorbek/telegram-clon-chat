import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { allMessages, sendMessage, markAsRead } from '../controllers/messageController.js';

const router = Router();

router.get('/:chatId', protect, allMessages);
router.post('/', protect, sendMessage);
router.put('/read/:chatId', protect, markAsRead);

export default router;
