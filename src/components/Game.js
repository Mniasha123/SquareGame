import React, { useState, useEffect, useCallback } from 'react';
import Board from './Board';
import GameOver from './GameOver';
import { initializeBoard, moveBoard, canMove } from '../utils/gameLogic';
import '../styles/Game.css';

const Game = ({ boardSize }) => {
  const [board, setBoard] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  // Initialize the game board
  useEffect(() => {
    const newBoard = initializeBoard(boardSize);
    setBoard(newBoard);
    setScore(0);
    setGameOver(false);
    setWon(false);
  }, [boardSize]);

  // Handle keyboard events
  const handleKeyDown = useCallback((event) => {
    if (gameOver) return;

    let direction;
    switch (event.key) {
      case 'ArrowUp':
        direction = 'up';
        break;
      case 'ArrowDown':
        direction = 'down';
        break;
      case 'ArrowLeft':
        direction = 'left';
        break;
      case 'ArrowRight':
        direction = 'right';
        break;
      default:
        return;
    }

    const { newBoard, scoreToAdd, merged } = moveBoard(board, direction);
    
    if (merged) {
      setBoard(newBoard);
      setScore(prevScore => prevScore + scoreToAdd);
      
      // Check if player won
      if (newBoard.flat().includes(2048)) {
        setWon(true);
        setGameOver(true);
      } else if (!canMove(newBoard)) {
        setGameOver(true);
      }
    }
  }, [board, gameOver]);

  // Add and remove event listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <div className="game-container">
      <div className="game-info">
        <div className="score-container">
          <span className="score-label">Score:</span>
          <span className="score-value">{score}</span>
        </div>
      </div>
      <Board board={board} />
      {gameOver && <GameOver won={won} score={score} />}
    </div>
  );
};

export default Game;