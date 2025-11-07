const Card = require('../models/Card');
const List = require('../models/List');

// @desc    Create a new card in a list
// @route   POST /api/lists/:listId/cards
// @access  Private
const createCard = async (req, res) => {
  try {
    const { title, description } = req.body;
    const { listId } = req.params;

    if (!title) {
      return res.status(400).json({ message: 'Please provide a card title' });
    }

    const list = await List.findById(listId).populate('board');

    if (!list) {
      return res.status(404).json({ message: 'List not found' });
    }

    // Check if user owns the board
    if (list.board.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Get the position for the new card
    const cardsCount = await Card.countDocuments({ list: listId });

    const card = await Card.create({
      title,
      description: description || '',
      list: listId,
      position: cardsCount,
    });

    // Add card to list
    list.cards.push(card._id);
    await list.save();

    res.status(201).json(card);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update card
// @route   PUT /api/cards/:id
// @access  Private
const updateCard = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id)
      .populate({
        path: 'list',
        populate: { path: 'board' },
      });

    if (!card) {
      return res.status(404).json({ message: 'Card not found' });
    }

    // Check if user owns the board
    if (card.list.board.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    card.title = req.body.title !== undefined ? req.body.title : card.title;
    card.description = req.body.description !== undefined ? req.body.description : card.description;

    const updatedCard = await card.save();

    res.json(updatedCard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete card
// @route   DELETE /api/cards/:id
// @access  Private
const deleteCard = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id)
      .populate({
        path: 'list',
        populate: { path: 'board' },
      });

    if (!card) {
      return res.status(404).json({ message: 'Card not found' });
    }

    // Check if user owns the board
    if (card.list.board.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Remove card from list
    await List.findByIdAndUpdate(card.list._id, {
      $pull: { cards: card._id },
    });

    await card.deleteOne();

    res.json({ message: 'Card removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Move card to different list or reorder
// @route   PUT /api/cards/:cardId/move
// @access  Private
const moveCard = async (req, res) => {
  try {
    const { cardId } = req.params;
    const { sourceListId, destinationListId, sourceIndex, destinationIndex } = req.body;

    const card = await Card.findById(cardId)
      .populate({
        path: 'list',
        populate: { path: 'board' },
      });

    if (!card) {
      return res.status(404).json({ message: 'Card not found' });
    }

    // Check if user owns the board
    if (card.list.board.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const sourceList = await List.findById(sourceListId);
    const destinationList = await List.findById(destinationListId);

    if (!sourceList || !destinationList) {
      return res.status(404).json({ message: 'List not found' });
    }

    // Remove card from source list
    sourceList.cards.splice(sourceIndex, 1);
    await sourceList.save();

    // Add card to destination list
    destinationList.cards.splice(destinationIndex, 0, cardId);
    await destinationList.save();

    // Update card's list reference if moved to different list
    if (sourceListId !== destinationListId) {
      card.list = destinationListId;
    }

    // Update card position
    card.position = destinationIndex;
    await card.save();

    // Update positions for all cards in both lists
    await updateCardPositions(sourceListId);
    if (sourceListId !== destinationListId) {
      await updateCardPositions(destinationListId);
    }

    res.json({ message: 'Card moved successfully', card });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper function to update card positions
const updateCardPositions = async (listId) => {
  const list = await List.findById(listId).populate('cards');
  
  for (let i = 0; i < list.cards.length; i++) {
    await Card.findByIdAndUpdate(list.cards[i]._id, { position: i });
  }
};

module.exports = {
  createCard,
  updateCard,
  deleteCard,
  moveCard,
};
