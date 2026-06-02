import React from 'react';
import '../styles/components/MenuGrid.css';

const MenuGrid = ({ menuItems, onShowDetail }) => {
  return (
    <main className="menu-section">
      <div className="menu-header">
        <h2>Menu</h2>
      </div>
      <div className="menu-grid">
        {menuItems.map((item) => (
          <div key={item.id} className="menu-card" onClick={() => onShowDetail(item.id)}>
            <div className="card-image-box">
              <img src={item.icon} alt={item.label} />
            </div>
            <div className="card-title">{item.label}</div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default MenuGrid;
