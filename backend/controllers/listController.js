const List = require('../models/List');
const Board = require('../models/Board');
const Card = require('../models/Card');

// @desc    Create a new list in a board
// @route   POST /api/boards/:boardId/lists
// @access  Private
const createList = async (req, res) => {
  try {
    const { title } = req.body;
    const { boardId } = req.params;

    if (!title) {
      return res.status(400).json({ message: 'Please provide a list title' });
    }

    const board = await Board.findById(boardId);

    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }

    // Check if user owns the board
    if (board.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Get the position for the new list
    const listsCount = await List.countDocuments({ board: boardId });

    const list = await List.create({
      title,
      board: boardId,
      position: listsCount,
    });

    // Add list to board
    board.lists.push(list._id);
    await board.save();

    res.status(201).json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update list
// @route   PUT /api/lists/:id
// @access  Private
const updateList = async (req, res) => {
  try {
    const list = await List.findById(req.params.id).populate('board');

    if (!list) {
      return res.status(404).json({ message: 'List not found' });
    }

    // Check if user owns the board
    if (list.board.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    list.title = req.body.title || list.title;
    const updatedList = await list.save();

    res.json(updatedList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete list
// @route   DELETE /api/lists/:id
// @access  Private
const deleteList = async (req, res) => {
  try {
    const list = await List.findById(req.params.id).populate('board');

    if (!list) {
      return res.status(404).json({ message: 'List not found' });
    }

    // Check if user owns the board
    if (list.board.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Delete all cards in the list
    await Card.deleteMany({ list: list._id });

    // Remove list from board
    await Board.findByIdAndUpdate(list.board._id, {
      $pull: { lists: list._id },
    });

    await list.deleteOne();

    res.json({ message: 'List removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createList,
  updateList,
  deleteList,
};
