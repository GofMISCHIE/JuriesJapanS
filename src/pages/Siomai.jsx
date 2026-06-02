import React from 'react';
import '../styles/pages/Siomai.css';

const Siomai = ({ onBack }) => {
  const data = {
    title: 'Siomai',
    grid: [
      { name: 'REGULAR SIOMAI', sub: '4 Pcs', price: 'P25', image: '/Images/regularsiomai.png' },
      { name: 'BIG SIOMAI', sub: '2 Pcs', price: 'P25', image: '/Images/Siomai.png' },
      { name: 'REGULAR SIOMAI', sub: '4 Pcs W/ Rice', price: 'P40', image: '/Images/regularsiomai.png' },
      { name: 'BIG SIOMAI', sub: '3 Pcs w/ Rice', price: 'P55', image: '/Images/Siomai.png' }
    ]
  };
  
  return (
    <div className="detail-view page-siomai">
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

export default Siomai;
