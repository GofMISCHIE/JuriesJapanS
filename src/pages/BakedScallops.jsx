import React from 'react';
import '../styles/pages/BakedScallops.css';

const BakedScallops = ({ onBack }) => {
  const data = {
    title: 'Baked Scallops',
    subtitle: 'Baked Cheesy Garlic Scallop',
    image: '/Images/BakedScal.jpg',
    pricelist: [
      { qty: '17 pcs', price: 'P150' },
      { qty: '25 pcs', price: 'P200' },
      { qty: '37 pcs', price: 'P300' },
      { qty: '80 pcs', price: 'P600' },
      { qty: '120 pcs', price: 'P950' }
    ]
  };
  
  return (
    <div className="detail-view page-baked-scallops">
      <div className="detail-header">
        <h2>{data.title}</h2>
      </div>
      <div className="detail-content-wrapper">
        <div className="detail-content">
          <div className="detail-image-card">
            <img src={data.image} alt={data.title} />
            <h3>{data.subtitle}</h3>
          </div>
          <div className="pricelist-card">
            <div className="pricelist-badge">PRICELIST</div>
            <div className="pricelist-items">
              {data.pricelist.map((item, index) => (
                <div key={index} className="pricelist-row">
                  <span>{item.qty}</span>
                  <span>{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <button className="back-btn" onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  );
};

export default BakedScallops;
