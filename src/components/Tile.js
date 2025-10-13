import React from 'react';
import '../styles/Tile.css';

const Tile = ({ value, position }) => {
  const classNames = ['tile'];
  if (value) {
    classNames.push(`tile-${value}`);
  } else {
    classNames.push('tile-empty');
  }

  const style = {
    top: `${position.y * 25}%`,
    left: `${position.x * 25}%`,
  };

  return (
    <div className={classNames.join(' ')} style={style}>
      {value !== 0 && value}
    </div>
  );
};

export default Tile;