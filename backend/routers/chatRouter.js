import express from 'express';
import { chatWithAI } from '../Controllers/chatController.js';

const router = express.Router();

router.post('/', chatWithAI);

export default router;
