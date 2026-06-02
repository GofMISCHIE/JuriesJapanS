import React from 'react';
import '../styles/pages/Others.css';

const Others = ({ onBack }) => {
  const data = {
    title: 'Others',
    grid: [
      { name: 'CHEESE STICKS', sub: '8 Pcs', price: 'P25', image: '/Images/Others.png' },
      { name: 'FRIES', prices: [{ label: 'Small', value: 'P30' }, { label: 'Medium', value: 'P55' }], image: '/Images/Fries.jpg' },
      { name: 'RED ICED TEA', prices: [{ label: '1LT', value: 'P60' }, { label: '16oz', value: 'P30' }], image: '/Images/redjuice.png' }
    ]
  };
  
  return (
    <div className="detail-view page-others">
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
                  {item.prices && (
                    <>
                      {item.prices.map((p, idx) => (
                        <div key={idx} className="sushi-price multi-price">
                          <span className="price-label">{p.label}</span>
                          {p.value}
                        </div>
                      ))}
                    </>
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

export default Others;
