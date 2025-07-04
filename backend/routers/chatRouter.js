import express from 'express';
import { chatWithAI, generateNotes, generateQuiz } from '../controllers/chatController.js';

const router = express.Router();

// Chat endpoint
router.post('/', chatWithAI);

// Notes generation endpoint
router.post('/notes', generateNotes);

// Quiz generation endpoint
router.post('/quiz', generateQuiz);

export default router;
