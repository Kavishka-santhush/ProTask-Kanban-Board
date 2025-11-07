import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import {
  getBoard,
  createList,
  moveCard,
  updateBoardLocally,
} from '../features/boards/boardSlice';
import List from '../components/List';
import Spinner from '../components/Spinner';
import './Board.css';

function Board() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { currentBoard, isLoading } = useSelector((state) => state.boards);

  const [showAddList, setShowAddList] = useState(false);
  const [listTitle, setListTitle] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }

    dispatch(getBoard(id));
  }, [user, id, navigate, dispatch]);

  const onAddList = (e) => {
    e.preventDefault();
    if (listTitle.trim()) {
      dispatch(createList({ boardId: id, title: listTitle }));
      setListTitle('');
      setShowAddList(false);
    }
  };

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    // Dropped outside the list
    if (!destination) {
      return;
    }

    // Dropped in the same position
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    // Update local state immediately for smooth UX
    const newBoard = { ...currentBoard };
    const sourceList = newBoard.lists.find(
      (list) => list._id === source.droppableId
    );
    const destList = newBoard.lists.find(
      (list) => list._id === destination.droppableId
    );

    const [movedCard] = sourceList.cards.splice(source.index, 1);
    destList.cards.splice(destination.index, 0, movedCard);

    dispatch(updateBoardLocally(newBoard));

    // Send update to backend
    dispatch(
      moveCard({
        cardId: draggableId,
        sourceListId: source.droppableId,
        destinationListId: destination.droppableId,
        sourceIndex: source.index,
        destinationIndex: destination.index,
      })
    );
  };

  if (isLoading || !currentBoard) {
    return <Spinner />;
  }

  return (
    <div className="board">
      <div className="board-header">
        <h1>{currentBoard.title}</h1>
        <button className="btn btn-back" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="all-lists" direction="horizontal" type="list">
          {(provided) => (
            <div
              className="lists-container"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              {currentBoard.lists.map((list) => (
                <List key={list._id} list={list} />
              ))}
              {provided.placeholder}

              <div className="add-list-container">
                {showAddList ? (
                  <form onSubmit={onAddList} className="add-list-form">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter list title..."
                      value={listTitle}
                      onChange={(e) => setListTitle(e.target.value)}
                      autoFocus
                    />
                    <div className="add-list-actions">
                      <button type="submit" className="btn btn-primary btn-sm">
                        Add List
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setShowAddList(false);
                          setListTitle('');
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <button
                    className="btn btn-add-list"
                    onClick={() => setShowAddList(true)}
                  >
                    + Add a list
                  </button>
                )}
              </div>
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default Board;
