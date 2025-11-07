const express = require('express');
const router = express.Router();
const {
  createList,
  updateList,
  deleteList,
} = require('../controllers/listController');
const { protect } = require('../middleware/auth');

router.route('/:id').put(protect, updateList).delete(protect, deleteList);

module.exports = router;
