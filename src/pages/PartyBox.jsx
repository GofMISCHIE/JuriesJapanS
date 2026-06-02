import React from 'react';
import '../styles/pages/PartyBox.css';

const PartyBox = ({ onBack }) => {
  const data = {
    title: 'Party Box',
    grid: [
      { 
        name: '58 PCS', 
        details: ['Chizuyaki', 'Cheesy Octobits', 'Cheesy Crab', 'Cheesy Bacon'],
        price: 'P850', 
        image: '/Images/PartyBox.png' 
      }
    ]
  };
  
  return (
    <div className="detail-view page-party-box">
      <div className="detail-header">
        <h2>{data.title}</h2>
      </div>
      <div className="detail-content-wrapper">
        <div className="tab-content-grid left-aligned">
          {data.grid.map((item, index) => (
            <div 
              key={index} 
              className="sushi-card large-item"
            >
              <img src={item.image} alt={item.name} />
              <div className="sushi-info">
                <div className="sushi-name-container">
                  <div className="sushi-name">{item.name}</div>
                  {item.details && (
                    <div className="sushi-details-list" style={{ marginTop: '5px' }}>
                      {item.details.map((detail, dIdx) => (
                        <div key={dIdx} style={{ fontSize: '10px', opacity: 0.8 }}>{detail}</div>
                      ))}
                    </div>
                  )}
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

export default PartyBox;
