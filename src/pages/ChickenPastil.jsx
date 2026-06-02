import React from 'react';
import '../styles/pages/ChickenPastil.css';

const ChickenPastil = ({ onBack }) => {
  const data = {
    title: 'Chicken Pastil',
    grid: [
      { name: 'SOLO', sub: '1 Rice', price: 'P35', image: '/Images/Pastil.png' },
      { name: 'DUO', sub: '2 Rice', price: 'P65', image: '/Images/pastildou.jpg' },
      { name: 'TUB', sub: '', price: 'P150', image: '/Images/pastildou.jpg' }
    ]
  };
  
  return (
    <div className="detail-view page-chicken-pastil">
      <div className="detail-header">
        <h2>{data.title}</h2>
      </div>
      <div className="detail-content-wrapper">
        <div className="tab-content-grid">
          {data.grid.map((item, index) => (
            <div key={index} className="sushi-card">
              <img src={item.image} alt={item.name} />
              <div className="sushi-info">
                <div className="sushi-name-container">
                  <div className="sushi-name">{item.name}</div>
                  {item.sub && <div className="sushi-subtext">{item.sub}</div>}
                </div>
                <div className="sushi-price-container">
                  {item.price && <span className="sushi-price">{item.price}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center' }}>
          <button className="back-btn" onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  );
};

export default ChickenPastil;
