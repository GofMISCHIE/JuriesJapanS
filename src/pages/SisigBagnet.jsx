import React from 'react';
import '../styles/pages/SisigBagnet.css';

const SisigBagnet = ({ onBack }) => {
  const data = {
    title: 'Sisig Bagnet',
    grid: [
      { name: 'BUDGET MEAL', price: 'P60', image: '/Images/SisigBagnet.png' },
      { name: 'DUO', price: 'P100', image: '/Images/SisigdounBarkada.jpg' },
      { name: 'BARKADA', price: 'P180', image: '/Images/SisigdounBarkada.jpg' },
      { name: 'SISIG BAGNET TOFU', price: 'P130', image: '/Images/sisigBT.jpg' },
      { name: 'SISIG TOFU', price: 'P50', image: '/Images/SisigdounBarkada.jpg' }
    ]
  };
  
  return (
    <div className="detail-view page-sisig-bagnet">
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
        <div style={{ textAlign: 'center' }}>
          <button className="back-btn" onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  );
};

export default SisigBagnet;
