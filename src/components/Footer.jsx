import React from 'react';
import config from '../config';
import './Footer.css'; // <-- Import your new Footer.css!

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {config.appName} - Helping data scientists streamline their workflow
      </div>
    </footer>
  );
};

export default Footer;
