import React from 'react';

function Confetti({ left, color }) {
  return (
    <div className="confetti" style={{ left, backgroundColor: color, top: '30vh' }}></div>
  );
}
export default Confetti;
