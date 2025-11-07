import React, { useState } from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { useDispatch } from 'react-redux';
import { updateCard, deleteCard } from '../features/boards/boardSlice';
import './Card.css';

function Card({ card, index }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(card.title);
  const [description, setDescription] = useState(card.description || '');
  const [showModal, setShowModal] = useState(false);

  const handleUpdate = () => {
    if (title.trim()) {
      dispatch(
        updateCard({
          cardId: card._id,
          cardData: { title, description },
        })
      );
      setIsEditing(false);
      setShowModal(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this card?')) {
      dispatch(deleteCard(card._id));
      setShowModal(false);
    }
  };

  return (
    <>
      <Draggable draggableId={card._id} index={index}>
        {(provided, snapshot) => (
          <div
            className={`card ${snapshot.isDragging ? 'dragging' : ''}`}
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            onClick={() => setShowModal(true)}
          >
            <div className="card-title">{card.title}</div>
            {card.description && (
              <div className="card-description-indicator">📝</div>
            )}
          </div>
        )}
      </Draggable>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal card-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Card Details</h2>
              <button
                className="btn-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            {isEditing ? (
              <div className="card-edit-form">
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    autoFocus
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    className="form-control"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="4"
                  />
                </div>
                <div className="modal-actions">
                  <button className="btn btn-primary" onClick={handleUpdate}>
                    Save
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      setTitle(card.title);
                      setDescription(card.description || '');
                      setIsEditing(false);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="card-details">
                <div className="detail-section">
                  <h3>Title</h3>
                  <p>{card.title}</p>
                </div>
                {card.description && (
                  <div className="detail-section">
                    <h3>Description</h3>
                    <p>{card.description}</p>
                  </div>
                )}
                <div className="modal-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => setIsEditing(true)}
                  >
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={handleDelete}>
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Card;
