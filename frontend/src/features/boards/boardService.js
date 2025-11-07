import axios from 'axios';

const API_URL = '/api/boards/';

// Create new board
const createBoard = async (boardData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.post(API_URL, boardData, config);

  return response.data;
};

// Get user boards
const getBoards = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.get(API_URL, config);

  return response.data;
};

// Get single board
const getBoard = async (boardId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.get(API_URL + boardId, config);

  return response.data;
};

// Create list
const createList = async (boardId, listData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.post(
    API_URL + boardId + '/lists',
    listData,
    config
  );

  return response.data;
};

// Create card
const createCard = async (listId, cardData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.post(
    `/api/lists/${listId}/cards`,
    cardData,
    config
  );

  return response.data;
};

// Update card
const updateCard = async (cardId, cardData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.put(`/api/cards/${cardId}`, cardData, config);

  return response.data;
};

// Delete card
const deleteCard = async (cardId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.delete(`/api/cards/${cardId}`, config);

  return response.data;
};

// Move card
const moveCard = async (moveData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.put(
    `/api/cards/${moveData.cardId}/move`,
    moveData,
    config
  );

  return response.data;
};

const boardService = {
  createBoard,
  getBoards,
  getBoard,
  createList,
  createCard,
  updateCard,
  deleteCard,
  moveCard,
};

export default boardService;
