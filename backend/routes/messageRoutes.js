import express from 'express';
import { createMessage, deleteMessage, listMessages, markMessageRead } from '../controllers/messageController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/', createMessage);
router.get('/', protect, listMessages);
router.patch('/:id/read', protect, markMessageRead);
router.delete('/:id', protect, deleteMessage);
export default router;
