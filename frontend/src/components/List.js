import React, { useState } from 'react';
import { Droppable } from 'react-beautiful-dnd';
import { useDispatch } from 'react-redux';
import { createCard } from '../features/boards/boardSlice';
import Card from './Card';
import './List.css';

function List({ list }) {
  const dispatch = useDispatch();
  const [showAddCard, setShowAddCard] = useState(false);
  const [cardTitle, setCardTitle] = useState('');

  const onAddCard = (e) => {
    e.preventDefault();
    if (cardTitle.trim()) {
      dispatch(
        createCard({
          listId: list._id,
          cardData: { title: cardTitle },
        })
      );
      setCardTitle('');
      setShowAddCard(false);
    }
  };

  return (
    <div className="list">
      <div className="list-header">
        <h3>{list.title}</h3>
      </div>

      <Droppable droppableId={list._id} type="card">
        {(provided, snapshot) => (
          <div
            className={`cards-container ${
              snapshot.isDraggingOver ? 'dragging-over' : ''
            }`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {list.cards && list.cards.length > 0 ? (
              list.cards.map((card, index) => (
                <Card key={card._id} card={card} index={index} />
              ))
            ) : (
              <div className="no-cards"></div>
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <div className="list-footer">
        {showAddCard ? (
          <form onSubmit={onAddCard} className="add-card-form">
            <textarea
              className="card-textarea"
              placeholder="Enter a title for this card..."
              value={cardTitle}
              onChange={(e) => setCardTitle(e.target.value)}
              autoFocus
              rows="3"
            />
            <div className="add-card-actions">
              <button type="submit" className="btn btn-primary btn-sm">
                Add Card
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setShowAddCard(false);
                  setCardTitle('');
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button
            className="btn btn-add-card"
            onClick={() => setShowAddCard(true)}
          >
            + Add a card
          </button>
        )}
      </div>
    </div>
  );
}

export default List;
