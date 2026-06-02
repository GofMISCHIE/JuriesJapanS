import React from 'react';
import '../styles/pages/Takoyaki.css';

const Takoyaki = ({ activeTab, onTabChange, onBack }) => {
  const data = {
    title: 'Takoyaki',
    tabs: [
      { id: '4pcs', label: '4 PCS' },
      { id: '8pcs', label: '8 PCS' },
      { id: '12pcs', label: '12 PCS' },
      { id: '16pcs', label: '16 PCS' },
      { id: '24pcs', label: '24 PCS' }
    ],
    items: {
      '4pcs': [
        { name: 'YASAIYAKI', price: 'P55', image: '/Images/YASAIKI.jpg' },
        { name: 'CHIZUYAKI', price: 'P65', image: '/Images/Chizuyaki.jpg' },
        { name: 'OCTOBITS', price: 'P65', image: '/Images/Octo.jpg' },
        { name: 'CHEESY OCTOBITS', price: 'P85', image: '/Images/COcto.jpg' },
        { name: 'CHEESY BACON', price: 'P70', image: '/Images/CBacon.jpg' },
        { name: 'CHEESY CRAB', price: 'P70', image: '/Images/Takoyaki.png' }
      ],
      '8pcs': [
        { name: 'YASAIYAKI', price: 'P100', image: '/Images/YASAIKI.jpg' },
        { name: 'CHIZUYAKI', price: 'P120', image: '/Images/Chizuyaki.jpg' },
        { name: 'OCTOBITS', price: 'P120', image: '/Images/Octo.jpg' },
        { name: 'CHEESY OCTOBITS', price: 'P150', image: '/Images/COcto.jpg' },
        { name: 'CHEESY BACON', price: 'P150', image: '/Images/CBacon.jpg' }, 
        { name: 'CHEESY CRAB', price: 'P140', image: '/Images/Takoyaki.png' }
      ],
      '12pcs': [
        { name: 'YASAIYAKI', price: 'P140', image: '/Images/YASAIKI.jpg' },
        { name: 'CHIZUYAKI', price: 'P180', image: '/Images/Chizuyaki.jpg' },
        { name: 'OCTOBITS', price: 'P180', image: '/Images/Octo.jpg' },
        { name: 'CHEESY OCTOBITS', price: 'P200', image: '/Images/COcto.jpg' },
        { name: 'CHEESY BACON', price: 'P190', image: '/Images/CBacon.jpg' },
        { name: 'CHEESY CRAB', price: 'P190', image: '/Images/Takoyaki.png' }
      ],
      '16pcs': [
        { name: 'YASAIYAKI', price: 'P180', image: '/Images/YASAIKI.jpg' },
        { name: 'CHIZUYAKI', price: 'P230', image: '/Images/Chizuyaki.jpg' },
        { name: 'OCTOBITS', price: 'P230', image: '/Images/Octo.jpg' },
        { name: 'CHEESY OCTOBITS', price: 'P270', image: '/Images/COcto.jpg' },
        { name: 'CHEESY BACON', price: 'P250', image: '/Images/CBacon.jpg' },
        { name: 'CHEESY CRAB', price: 'P250', image: '/Images/Takoyaki.png' }
      ],
      '24pcs': [
        { name: 'YASAIYAKI', price: 'P270', image: '/Images/YASAIKI.jpg' },
        { name: 'CHIZUYAKI', price: 'P350', image: '/Images/Chizuyaki.jpg' },
        { name: 'OCTOBITS', price: 'P350', image: '/Images/Octo.jpg' },
        { name: 'CHEESY OCTOBITS', price: 'P380', image: '/Images/COcto.jpg' },
        { name: 'CHEESY BACON', price: 'P370', image: '/Images/CBacon.jpg' },
        { name: 'CHEESY CRAB', price: 'P370', image: '/Images/Takoyaki.png' }
      ]
    },
    sideTitle: 'EXTRA ADD ONS:',
    sideItems: {
      '4pcs': [
        { name: 'Tako Sauce', price: 'P10' },
        { name: 'Kwepie Mayo', price: 'P10' },
        { name: 'Bonito / Porkfloss', price: 'P10' },
        { name: 'Cheese', price: 'P10' }
      ],
      '8pcs': [
        { name: 'Tako Sauce', price: 'P30' },
        { name: 'Kwepie Mayo', price: 'P30' },
        { name: 'Bonito / Porkfloss', price: 'P30' },
        { name: 'Cheese', price: 'P30' }
      ],
      '12pcs': [
        { name: 'Tako Sauce', price: 'P40' },
        { name: 'Kwepie Mayo', price: 'P40' },
        { name: 'Bonito / Porkfloss', price: 'P40' },
        { name: 'Cheese', price: 'P40' }
      ],
      '16pcs': [
        { name: 'Tako Sauce', price: 'P50' },
        { name: 'Kwepie Mayo', price: 'P50' },
        { name: 'Bonito / Porkfloss', price: 'P50' },
        { name: 'Cheese', price: 'P50' }
      ],
      '24pcs': [
        { name: 'Tako Sauce', price: 'P70' },
        { name: 'Kwepie Mayo', price: 'P70' },
        { name: 'Bonito / Porkfloss', price: 'P70' },
        { name: 'Cheese', price: 'P70' }
      ]
    }
  };
  
  return (
    <div className="detail-view page-takoyaki">
      <div className="detail-header">
        <h2>{data.title}</h2>
      </div>
      <div className="detail-content-wrapper">
        <div className="detail-with-side-panel">
          <div className="main-detail-area">
            <div className="tabs-container">
              {data.tabs.map((tab) => (
                <button 
                  key={tab.id} 
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => onTabChange(tab.id)}
                  style={{ minWidth: '120px' }}
                >
                  <span className="tab-label">{tab.label}</span>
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
          </div>
          <div className="side-panel">
            <div className="side-panel-header">{data.sideTitle}</div>
            <div className="addons-grid">
              {(data.sideItems[activeTab] || data.sideItems).map((item, index) => (
                <div key={index} className="addon-card">
                  <span className="addon-name">{item.name}</span>
                  <span className="addon-price">{item.price}</span>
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

export default Takoyaki;
