import React from 'react';
import '../styles/pages/ShawarmaRice.css';

const ShawarmaRice = ({ onBack }) => {
  const data = {
    title: 'Shawarma Rice',
    grid: [
      { name: 'SOLO', price: 'P65', image: '/Images/soloShawarma.jpg' },
      { name: 'DUO', price: 'P100', image: '/Images/ShawarmaRice.png' }
    ]
  };
  
  return (
    <div className="detail-view page-shawarma-rice">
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
                </div>
                <div className="sushi-price-container">
                  {item.price && <span className="sushi-price">{item.price}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div>
          <button className="back-btn" onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  );
};

export default ShawarmaRice;
