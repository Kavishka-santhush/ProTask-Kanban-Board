import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import boardService from './boardService';

const initialState = {
  boards: [],
  currentBoard: null,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};

// Create new board
export const createBoard = createAsyncThunk(
  'boards/create',
  async (boardData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await boardService.createBoard(boardData, token);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get user boards
export const getBoards = createAsyncThunk(
  'boards/getAll',
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await boardService.getBoards(token);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get single board
export const getBoard = createAsyncThunk(
  'boards/getOne',
  async (id, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await boardService.getBoard(id, token);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Create list
export const createList = createAsyncThunk(
  'boards/createList',
  async ({ boardId, title }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await boardService.createList(boardId, { title }, token);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Create card
export const createCard = createAsyncThunk(
  'boards/createCard',
  async ({ listId, cardData }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await boardService.createCard(listId, cardData, token);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Update card
export const updateCard = createAsyncThunk(
  'boards/updateCard',
  async ({ cardId, cardData }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await boardService.updateCard(cardId, cardData, token);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete card
export const deleteCard = createAsyncThunk(
  'boards/deleteCard',
  async (cardId, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      await boardService.deleteCard(cardId, token);
      return cardId;
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Move card
export const moveCard = createAsyncThunk(
  'boards/moveCard',
  async (moveData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await boardService.moveCard(moveData, token);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const boardSlice = createSlice({
  name: 'boards',
  initialState,
  reducers: {
    reset: (state) => initialState,
    updateBoardLocally: (state, action) => {
      state.currentBoard = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createBoard.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createBoard.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.boards.push(action.payload);
      })
      .addCase(createBoard.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getBoards.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getBoards.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.boards = action.payload;
      })
      .addCase(getBoards.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getBoard.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getBoard.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.currentBoard = action.payload;
      })
      .addCase(getBoard.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createList.fulfilled, (state, action) => {
        if (state.currentBoard) {
          state.currentBoard.lists.push(action.payload);
        }
      })
      .addCase(createCard.fulfilled, (state, action) => {
        if (state.currentBoard) {
          const list = state.currentBoard.lists.find(
            (l) => l._id === action.payload.list
          );
          if (list) {
            list.cards.push(action.payload);
          }
        }
      })
      .addCase(updateCard.fulfilled, (state, action) => {
        if (state.currentBoard) {
          state.currentBoard.lists.forEach((list) => {
            const cardIndex = list.cards.findIndex(
              (c) => c._id === action.payload._id
            );
            if (cardIndex !== -1) {
              list.cards[cardIndex] = action.payload;
            }
          });
        }
      })
      .addCase(deleteCard.fulfilled, (state, action) => {
        if (state.currentBoard) {
          state.currentBoard.lists.forEach((list) => {
            list.cards = list.cards.filter((c) => c._id !== action.payload);
          });
        }
      });
  },
});

export const { reset, updateBoardLocally } = boardSlice.actions;
export default boardSlice.reducer;
