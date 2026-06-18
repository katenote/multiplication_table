import React from 'react';

function StartScreen({ onImageUpload, onStart }) {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onImageUpload(URL.createObjectURL(file));
    }
  };

  return (
    <div style={{
        position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.95)', padding: '40px',
        borderRadius: '30px', boxShadow: '0 15px 40px rgba(0,0,0,0.2)', zIndex: 20
    }}>
        <h1 style={{fontSize: '3vw', margin: '0 0 10px 0', color: '#e91e63'}}>내가 좋아하는 캐릭터와 함께 구구단 외우기</h1>
        <p style={{fontSize: '1.2vw', color: '#555'}}>좋아하는 캐릭터 사진을 올려 재미있게 구구단을 배워보아요!</p>
        <div style={{marginTop: '15px'}}>
            <label htmlFor="image-upload" style={{
                cursor: 'pointer', color: '#1976d2', fontWeight: 'bold', 
                padding: '10px', border: '2px dashed #1976d2', borderRadius: '10px', display: 'block', textAlign: 'center'
            }}>
                📸 좋아하는 캐릭터 사진 올리기
            </label>
            <input type="file" id="image-upload" accept="image/*" style={{display: 'none'}} onChange={handleFileChange} />
        </div>
        <button onClick={onStart} style={{
            fontSize: '2vw', padding: '15px 40px', marginTop: '20px',
            borderRadius: '50px', background: '#ff4081', color: 'white',
            border: 'none', cursor: 'pointer', boxShadow: '0 8px 25px rgba(255, 64, 129, 0.4)',
            fontWeight: 'bold', transition: 'all 0.2s'
        }}
        onMouseOver={e => { e.target.style.transform = 'translateY(-5px) scale(1.05)'; e.target.style.background = '#e91e63'; }}
        onMouseOut={e => { e.target.style.transform = 'none'; e.target.style.background = '#ff4081'; }}
        >
            영상 재생하기 ▶
        </button>
    </div>
  );
}
export default StartScreen;
