import { useState, useEffect } from 'react';
import StartScreen from './components/StartScreen';
import GuguBoard from './components/GuguBoard';
import './App.css';

const colors = [
    { bg: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', border: '#ffb6c1' }, 
    { bg: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%)', border: '#ffb6c1' }, 
    { bg: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)', border: '#69f0ae' }, 
    { bg: 'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)', border: '#ffb74d' }, 
    { bg: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)', border: '#b39ddb' }, 
    { bg: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)', border: '#81d4fa' }, 
    { bg: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', border: '#ffab91' }, 
    { bg: 'linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)', border: '#b0bec5' }, 
    { bg: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)', border: '#f48fb1' }  
];

function App() {
  const [imageUrl, setImageUrl] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentDan, setCurrentDan] = useState(0); 

  useEffect(() => {
    document.body.style.background = currentDan === 0 ? colors[0].bg : colors[currentDan - 1].bg;
  }, [currentDan]);

  const handleStart = () => {
    if (!imageUrl) {
      alert("먼저 사진을 업로드해주세요!");
      return;
    }
    setIsPlaying(true);
  };

  return (
    <div className="app-container">
      {!isPlaying ? (
        <StartScreen onImageUpload={setImageUrl} onStart={handleStart} />
      ) : (
        <GuguBoard imageUrl={imageUrl} currentDan={currentDan} setCurrentDan={setCurrentDan} theme={currentDan === 0 ? colors[0] : colors[currentDan - 1]} onComplete={() => {}} />
      )}
    </div>
  );
}
export default App;
