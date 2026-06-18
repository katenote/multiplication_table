import React, { useState, useEffect } from 'react';
import Confetti from './Confetti';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function GuguBoard({ imageUrl, currentDan, setCurrentDan, theme, onComplete }) {
  const [equation, setEquation] = useState('');
  const [equationClass, setEquationClass] = useState('');
  const [equationStyle, setEquationStyle] = useState({});
  const [characterAnim, setCharacterAnim] = useState('idle-anim');
  const [confettis, setConfettis] = useState([]);

  const addConfetti = () => {
    const newConfettis = Array.from({ length: 20 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100 + 'vw',
      color: ['#ffeb3b', '#ff4081', '#00e5ff', '#b2ff59'][Math.floor(Math.random() * 4)]
    }));
    setConfettis(prev => [...prev, ...newConfettis]);
    setTimeout(() => {
      setConfettis(prev => prev.filter(c => !newConfettis.find(n => n.id === c.id)));
    }, 1000);
  };

  useEffect(() => {
    let isCancelled = false;

    const playVideo = async () => {
      for (let i = 2; i <= 9; i++) {
        if (isCancelled) return;
        setCurrentDan(i);

        setEquation(`⭐ ${i}단 시작! ⭐`);
        setEquationClass('pop-in');
        setEquationStyle({ color: '#e91e63', fontSize: '5vw' });
        await sleep(2500);
        
        for (let j = 1; j <= 9; j++) {
          if (isCancelled) return;
          setEquation(`${i} x ${j} = ?`);
          setEquationClass(''); 
          await sleep(50);
          setEquationClass('fade-in');
          setEquationStyle({ color: '#333' });
          await sleep(1500);

          if (isCancelled) return;
          setEquation(`${i} x ${j} = ${i * j}`);
          setEquationClass('pop-in sparkle');
          
          setCharacterAnim('');
          await sleep(50);
          setCharacterAnim('jump-anim');
          addConfetti();

          await sleep(700);
          if (isCancelled) return;
          setCharacterAnim('idle-anim');
          await sleep(1300);
        }
      }
      if (isCancelled) return;
      setEquation('참 잘했어요! 🌟🎉');
      setEquationClass('pop-in sparkle');
      setEquationStyle({ color: '#e91e63', fontSize: '5vw' });
      
      setCharacterAnim('jump-anim');
      addConfetti();
      setTimeout(() => {
        setCharacterAnim('');
        setTimeout(() => {
          setCharacterAnim('jump-anim');
          addConfetti();
        }, 50);
      }, 800);
      onComplete();
    };

    playVideo();

    return () => { isCancelled = true; };
  }, []);

  return (
    <div className="center-content">
      <div id="board" style={{
          width: '70%', maxWidth: '700px', height: '25vh', background: 'rgba(255, 255, 255, 0.95)',
          border: `8px solid ${theme.border}`, borderRadius: '40px', display: 'flex',
          justifyContent: 'center', alignItems: 'center', boxShadow: '0 15px 35px rgba(0,0,0,0.15)',
          marginBottom: '30px', transition: 'border-color 1s ease', zIndex: 10
      }}>
        <div id="equation" className={equationClass} style={{
            fontSize: '7vw', fontWeight: 'bold', textAlign: 'center',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)', transition: 'font-size 0.3s', ...equationStyle
        }}>
            {equation}
        </div>
      </div>
      
      <img id="character-img" className={characterAnim} src={imageUrl} alt="Characters" style={{
          width: '70vw', maxWidth: '800px', height: '45vh', objectFit: 'contain',
          filter: 'drop-shadow(0px 20px 25px rgba(0,0,0,0.3))', transformOrigin: 'bottom center'
      }} />

      {confettis.map(c => <Confetti key={c.id} left={c.left} color={c.color} />)}
    </div>
  );
}
export default GuguBoard;
