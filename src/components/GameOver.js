import React from 'react';
import '../styles/GameOver.css';

const GameOver = ({ score, onRestart, win }) => {
  return (
    <div className="game-over">
      <div className="game-over-message">
        {win ? 'You Win!' : 'Game Over!'}
      </div>
      <div className="final-score">Score: {score}</div>
      <button className="restart-button" onClick={onRestart}>
        Play Again
      </button>
    </div>
  );
};

export default GameOver;