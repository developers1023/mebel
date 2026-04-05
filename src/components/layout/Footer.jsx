// src/components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3>🛋️ МебельТут</h3>
          <p>Ваш надежный партнер в создании уютного дома. Качественная мебель с доставкой по всей России.</p>
        </div>
        
        <div className="footer-section">
          <h3>Категории</h3>
          <p><Link to="/catalog">Гостиная</Link></p>
          <p><Link to="/catalog">Спальня</Link></p>
          <p><Link to="/catalog">Кухня</Link></p>
          <p><Link to="/catalog">Кабинет</Link></p>
        </div>
        
        <div className="footer-section">
          <h3>Покупателям</h3>
          <p><Link to="/delivery">Доставка и оплата</Link></p>
          <p><Link to="/contacts">Контакты</Link></p>
          <p><Link to="/about">О нас</Link></p>
          <p>Гарантия и возврат</p>
        </div>
        
        <div className="footer-section">
          <h3>Контакты</h3>
          <p>📞 +7 (999) 000-00-00</p>
          <p>✉️ shop@mebeltut.ru</p>
          <p>📍 г. Москва, ул. Лесная, д. 5</p>
          <p>🕐 Пн-Пт: 9:00 - 20:00</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 МебельТут. Все права защищены.</p>
      </div>
    </footer>
  );
};

export default Footer;