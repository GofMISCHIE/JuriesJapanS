import React from 'react';
import '../styles/pages/ChickBites.css';

const ChickBites = ({ onShowDetail, onBack }) => {
  const data = {
    title: 'Chick Bites',
    grid: [
      { name: 'TRIO WINGS', sub: '3pcs Wings w/ Rice', price: 'P99', image: '/Images/3wings.jpg' },
      { name: 'CHICKEN POPPER RICE', sub: '', price: 'P75', image: '/Images/ChickenPop.jpg' },
      { name: 'CHICK N\' FRIES', sub: 'Poppers w/ Fries', prices: [{ label: 'SOLO', value: 'P89' }, { label: 'KADA', value: 'P170' }], image: '/Images/ChicknFries.jpg' },
      { name: 'CHICKEN WINGS', sub: '', info: 'Click for more info', target: 'chicken-wings-detail', image: '/Images/Wings.jpg' },
      { name: 'POPPER PLATER', sub: 'Chicken Popper', prices: [{ label: 'SOLO', value: 'P99' }, { label: 'KADA', value: 'P189' }], image: '/Images/ChickenBites.png' },
      { name: 'CHICK SKIN', sub: '', prices: [{ label: 'SOLO', value: 'P69' }, { label: 'KADA', value: 'P130' }], image: '/Images/Cskin.jpg' }
    ]
  };
  
  return (
    <div className="detail-view page-chick-bites">
      <div className="detail-header">
        <h2>{data.title}</h2>
      </div>
      <div className="detail-content-wrapper">
        <div className="tab-content-grid">
          {data.grid.map((item, index) => (
            <div 
              key={index} 
              className="sushi-card" 
              onClick={() => item.target && onShowDetail(item.target)}
              style={{ cursor: item.target ? 'pointer' : 'default' }}
            >
              <img src={item.image} alt={item.name} />
              <div className="sushi-info">
                <div className="sushi-name-container">
                  <div className="sushi-name">{item.name}</div>
                  {item.sub && <div className="sushi-subtext">{item.sub}</div>}
                </div>
                <div className="sushi-price-container">
                  {item.price && <span className="sushi-price">{item.price}</span>}
                  {item.prices && (
                    <>
                      {item.prices.map((p, idx) => (
                        <div key={idx} className="sushi-price" style={{ fontSize: '12px' }}>
                          <span style={{ fontSize: '10px', marginRight: '3px', opacity: 0.8 }}>{p.label}</span>
                          {p.value}
                        </div>
                      ))}
                    </>
                  )}
                  {item.info && (
                    <div className="sushi-price" style={{ fontSize: '10px', padding: '4px 10px' }}>
                      {item.info}
                    </div>
                  )}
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

export default ChickBites;
