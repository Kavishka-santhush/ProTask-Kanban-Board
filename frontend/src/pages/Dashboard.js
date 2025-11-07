import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getBoards, createBoard } from '../features/boards/boardSlice';
import Spinner from '../components/Spinner';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { boards, isLoading, isError, message } = useSelector(
    (state) => state.boards
  );

  const [showModal, setShowModal] = useState(false);
  const [boardTitle, setBoardTitle] = useState('');

  useEffect(() => {
    if (isError) {
      console.log(message);
    }

    if (!user) {
      navigate('/login');
    }

    dispatch(getBoards());
  }, [user, navigate, isError, message, dispatch]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (boardTitle.trim()) {
      dispatch(createBoard({ title: boardTitle }));
      setBoardTitle('');
      setShowModal(false);
    }
  };

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>My Boards</h1>
        <button className="btn btn-create" onClick={() => setShowModal(true)}>
          + Create New Board
        </button>
      </div>

      <div className="boards-grid">
        {boards.length > 0 ? (
          boards.map((board) => (
            <div
              key={board._id}
              className="board-card"
              onClick={() => navigate(`/board/${board._id}`)}
            >
              <h3>{board.title}</h3>
              <p className="board-date">
                Created: {new Date(board.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        ) : (
          <div className="no-boards">
            <p>No boards yet. Create your first board to get started!</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Board</h2>
            <form onSubmit={onSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Board title"
                  value={boardTitle}
                  onChange={(e) => setBoardTitle(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn btn-primary">
                  Create
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
