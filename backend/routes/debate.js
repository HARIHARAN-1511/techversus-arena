const express = require('express');
const router = express.Router();
const debateController = require('../controllers/debateController');

// Each AI has its own route so the frontend can call all 3 in parallel
// and update each column independently as responses arrive

router.post('/gemini', debateController.runGemini);
router.post('/groq', debateController.runGroq);
router.post('/mistral', debateController.runMistral);

module.exports = router;
