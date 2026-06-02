import React from 'react';
import '../styles/pages/BakedSushi.css';

const BakedSushi = ({ activeTab, onTabChange, onBack }) => {
  const data = {
    title: 'Baked Sushi',
    tabs: [
      { id: 'solo', label: 'Solo Tub', sub: '(1 to 2 pax)' },
      { id: 'small', label: 'Small Pan', sub: '(3 to 5 pax)' },
      { id: 'medium', label: 'Medium Pan', sub: '(6 to 9 pax)' }
    ],
    items: {
      'solo': [
        { name: 'Kani Sushi Mango', price: 'P150', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Tuna Sushi Mango', price: 'P200', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Kani Tuna Sushi Mango', price: 'P180', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Bacon Spam Sushi Mango', price: 'P180', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Crazy Baked Sushi Mango', price: 'P200', image: '/Images/Baked_Sushi-removebg-preview.png' }
      ],
      'small': [
        { name: 'Kani Sushi Mango', price: 'P280', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Tuna Sushi Mango', price: 'P400', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Kani Tuna Sushi Mango', price: 'P350', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Bacon Spam Sushi Mango', price: 'P350', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Crazy Baked Sushi Mango', price: 'P400', image: '/Images/Baked_Sushi-removebg-preview.png' }
      ],
      'medium': [
        { name: 'Kani Sushi Mango', price: 'P530', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Tuna Sushi Mango', price: 'P730', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Kani Tuna Sushi Mango', price: 'P650', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Bacon Spam Sushi Mango', price: 'P650', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Crazy Baked Sushi Mango', price: 'P730', image: '/Images/Baked_Sushi-removebg-preview.png' }
      ]
    }
  };
  
  return (
    <div className="detail-view page-baked-sushi">
      <div className="detail-header">
        <h2>{data.title}</h2>
      </div>
      <div className="detail-content-wrapper">
        <div className="tabs-container">
          {data.tabs.map((tab) => (
            <button 
              key={tab.id} 
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              <span className="tab-label">{tab.label}</span>
              <span className="tab-sub">{tab.sub}</span>
            </button>
          ))}
        </div>
        <div className="tab-content-grid">
          {data.items[activeTab]?.map((item, index) => (
            <div key={index} className="sushi-card">
              <img src={item.image} alt={item.name} />
              <div className="sushi-info">
                <span className="sushi-name">{item.name}</span>
                <span className="sushi-price">{item.price}</span>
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

export default BakedSushi;
