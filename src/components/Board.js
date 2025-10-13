import React from 'react';
import Tile from './Tile';
import '../styles/Board.css';

const Board = ({ board }) => {
  return (
    <div className="board">
      {board.map((row, rowIndex) => (
        row.map((value, colIndex) => (
          <Tile 
            key={`${rowIndex}-${colIndex}`} 
            value={value} 
            position={{ x: colIndex, y: rowIndex }} 
          />
        ))
      ))}
    </div>
  );
};

export default Board;