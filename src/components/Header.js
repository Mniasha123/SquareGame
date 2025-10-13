import React from 'react';
import '../styles/Header.css';

const Header = ({ onRestart, onChangeBoardSize, boardSize }) => {
  const handleSizeChange = (e) => {
    const size = parseInt(e.target.value, 10);
    onChangeBoardSize(size);
  };

  return (
    <header className="header">
      <h1>2048 Game</h1>
      <div className="controls">
        <div className="size-selector">
          <label htmlFor="board-size">Board Size:</label>
          <select 
            id="board-size" 
            value={boardSize} 
            onChange={handleSizeChange}
          >
            <option value="3">3x3</option>
            <option value="4">4x4</option>
            <option value="5">5x5</option>
            <option value="6">6x6</option>
          </select>
        </div>
        <button className="restart-button" onClick={onRestart}>
          New Game
        </button>
      </div>
    </header>
  );
};

export default Header;