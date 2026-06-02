import React from 'react';
import '../styles/pages/ChickenWingsDetail.css';

const ChickenWingsDetail = ({ onBack }) => {
  const data = {
    title: 'Chicken Wings',
    sideTitle: 'FLAVORS',
    sideItems: ['Gravy', 'Garlic Mayo', 'Garlic Parmesan', 'Honey Butter Garlic', 'Honey Spicy'],
    grid: [
      { name: '6 PCS WINGS', price: 'P189', image: '/Images/6wings.jpg' },
      { name: '12 PCS WINGS', price: 'P370', image: '/Images/Wings.jpg' },
      { name: '18 PCS WINGS', price: 'P560', image: '/Images/Wings.jpg' },
      { name: '24 PCS WINGS', price: 'P750', image: '/Images/Wings.jpg' },
      { name: '34 PCS WINGS', price: 'P999', image: '/Images/Wings.jpg' }
    ]
  };
  
  return (
    <div className="detail-view page-chicken-wings">
      <div className="detail-header">
        <h2>{data.title}</h2>
      </div>
      <div className="detail-content-wrapper">
        <div className="detail-with-side-panel">
          <div className="main-detail-area">
            <div className="tab-content-grid">
              {data.grid.map((item, index) => (
                <div key={index} className="sushi-card">
                  <img src={item.image} alt={item.name} />
                  <div className="sushi-info">
                    <span className="sushi-name">{item.name}</span>
                    <span className="sushi-price">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="side-panel">
            <div className="side-panel-header">{data.sideTitle}</div>
            <div className="side-panel-items">
              {data.sideItems.map((item, index) => (
                <button key={index} className="side-panel-btn">{item}</button>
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

export default ChickenWingsDetail;
