// src/components/layout/Header.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartCount, favCount, onAuthClick, isAuthenticated, user }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-top">
          <Link to="/" className="navbar-logo" onClick={closeMenu}>
            <span className="logo-text">Мебель тут!</span>
          </Link>
          
          {/* Иконки на десктопе */}
          <div className="navbar-icons">
            {isAuthenticated ? (
              <Link to="/profile" className="navbar-icon-item">
                <div className="icon-wrapper">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <span className="icon-label">{user?.name || 'Профиль'}</span>
              </Link>
            ) : (
              <button onClick={onAuthClick} className="navbar-icon-item" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <div className="icon-wrapper">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <span className="icon-label">Войти</span>
              </button>
            )}
            
            <Link to="/favorites" className="navbar-icon-item">
              <div className="icon-wrapper">
                <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                {favCount > 0 && <span className="badge">{favCount}</span>}
              </div>
              <span className="icon-label">Избранное</span>
            </Link>
            
            <Link to="/cart" className="navbar-icon-item">
              <div className="icon-wrapper">
                <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
                {cartCount > 0 && <span className="badge">{cartCount}</span>}
              </div>
              <span className="icon-label">Корзина</span>
            </Link>
          </div>
          
          {/* Бургер-кнопка для мобильных */}
          <button 
            className={`burger-btn ${isMenuOpen ? 'hidden' : ''}`} 
            onClick={toggleMenu}
            aria-label="Меню"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
        
        {/* НАВИГАЦИЯ ДЛЯ ДЕСКТОПА */}
        <div className="navbar-bottom">
          <ul className="navbar-menu">
            <li><Link to="/" className="menu-link">Главная</Link></li>
            <li><Link to="/catalog" className="menu-link">Каталог</Link></li>
            <li><Link to="/contacts" className="menu-link">Контакты</Link></li>
            <li><Link to="/delivery" className="menu-link">Доставка</Link></li>
            <li><Link to="/about" className="menu-link">О нас</Link></li>
          </ul>
          
          <div className="navbar-admin">
            <Link to="/admin" className="admin-link">Админка</Link>
          </div>
        </div>
      </div>
      
      {/* Мобильное меню */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <span className="mobile-menu-title">Меню</span>
          <button className="mobile-menu-close" onClick={closeMenu}>✕</button>
        </div>
        
        <div className="mobile-menu-content">
          {/* Навигация */}
          <div className="mobile-menu-section">
            <div className="mobile-menu-section-title">НАВИГАЦИЯ</div>
            <ul className="mobile-menu-nav">
              <li><Link to="/" onClick={closeMenu}>Главная</Link></li>
              <li><Link to="/catalog" onClick={closeMenu}>Каталог</Link></li>
              <li><Link to="/contacts" onClick={closeMenu}>Контакты</Link></li>
              <li><Link to="/delivery" onClick={closeMenu}>Доставка</Link></li>
              <li><Link to="/about" onClick={closeMenu}>О нас</Link></li>
            </ul>
          </div>
          
          {/* Аккаунт */}
          <div className="mobile-menu-section">
            <div className="mobile-menu-section-title">АККАУНТ</div>
            {isAuthenticated ? (
              <Link to="/profile" className="mobile-menu-link" onClick={closeMenu}>
                <span className="mobile-menu-icon">👤</span>
                <span>{user?.name || 'Профиль'}</span>
              </Link>
            ) : (
              <button className="mobile-menu-link" onClick={() => { onAuthClick(); closeMenu(); }}>
                <span className="mobile-menu-icon">👤</span>
                <span>Войти</span>
              </button>
            )}
          </div>
          
          {/* Корзина и избранное */}
          <div className="mobile-menu-section">
            <div className="mobile-menu-section-title">ПОКУПКИ</div>
            <Link to="/cart" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-menu-icon">🛒</span>
              <span>Корзина</span>
              {cartCount > 0 && <span className="mobile-menu-badge">{cartCount}</span>}
            </Link>
            <Link to="/favorites" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-menu-icon">❤️</span>
              <span>Избранное</span>
              {favCount > 0 && <span className="mobile-menu-badge">{favCount}</span>}
            </Link>
          </div>
          
          {/* Админка */}
          <div className="mobile-menu-section">
            <div className="mobile-menu-section-title">УПРАВЛЕНИЕ</div>
            <Link to="/admin" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-menu-icon">⚙️</span>
              <span>Админка</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Оверлей */}
      {isMenuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
    </nav>
  );
};

export default Header;