import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { allUsers } from '../controllers/userController.js';

const router = Router();

router.get('/', protect, allUsers);

export default router;
