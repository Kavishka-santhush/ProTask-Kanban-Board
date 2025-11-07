const express = require('express');
const router = express.Router();
const {
  createCard,
  updateCard,
  deleteCard,
  moveCard,
} = require('../controllers/cardController');
const { protect } = require('../middleware/auth');

router.route('/:id').put(protect, updateCard).delete(protect, deleteCard);
router.route('/:cardId/move').put(protect, moveCard);

module.exports = router;
