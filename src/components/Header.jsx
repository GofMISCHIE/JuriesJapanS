import React from 'react';
import '../styles/components/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-logo-right">
        <img src="/Images/JJFWhite-removebg-preview.png" alt="Jurie's Logo" />
      </div>
      <p className="welcome-text">Welcome to</p>
      <h1 className="main-title">Jurie's Japanese Food</h1>
      <div className="sub-info">
        EVERYDAY OPEN (3PM TO 10PM)<br />
        📍 BFRV LAS PIÑAS and MALAGASANG 2C IMUS CITY, CAVITE.
      </div>
      <div className="contact-bar">
        <div className="contact-item">
          <i className="fas fa-phone"></i>
          <span>09954742308</span>
        </div>
        <div className="contact-item">
          <i className="fas fa-envelope"></i>
          <span>juliresjapanesefood2020@gmail.com</span>
        </div>
        <div className="contact-item">
          <i className="fab fa-facebook"></i>
          <span>Jurie's Japanese Food</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
