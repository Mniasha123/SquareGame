import React, { useState } from 'react';
import Game from './components/Game';
import Header from './components/Header';
import './App.css';

function App() {
  const [boardSize, setBoardSize] = useState(4);
  const [gameKey, setGameKey] = useState(0);

  const restartGame = () => {
    setGameKey(prevKey => prevKey + 1);
  };

  const changeBoardSize = (size) => {
    setBoardSize(size);
    restartGame();
  };

  return (
    <div className="app">
      <Header 
        onRestart={restartGame} 
        onChangeBoardSize={changeBoardSize}
        boardSize={boardSize}
      />
      <Game 
        key={gameKey} 
        boardSize={boardSize} 
      />
    </div>
  );
}

export default App;
