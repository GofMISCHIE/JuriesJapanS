import React from 'react';
import '../styles/components/Sidebar.css';

const Sidebar = ({ menuItems, selectedId, onShowDetail, onHideDetail }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src="/Images/JJFWhite-removebg-preview.png" alt="Jurie's Logo" />
      </div>
      <div className="sidebar-menu-title" onClick={onHideDetail}>Menu</div>
      <div className="sidebar-items">
        {menuItems.map((item) => (
          <div 
            key={item.id} 
            className={`sidebar-item ${selectedId === item.id ? 'active' : ''}`}
            onClick={() => onShowDetail(item.id)}
          >
            <div className="item-icon">
              <img src={item.icon} alt="" />
            </div>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
