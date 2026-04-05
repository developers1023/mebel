// src/pages/admin/AdminLayout.jsx
import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const AdminLayout = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/admin', icon: '📊', label: 'Статистика', color: '#FFB800' },
    { path: '/admin/products', icon: '🛋️', label: 'Товары', color: '#FFB800' },
    { path: '/admin/orders', icon: '📦', label: 'Заказы', color: '#FFB800' },
    { path: '/admin/categories', icon: '📁', label: 'Категории', color: '#FFB800' },
  ];
  
  const isActive = (path) => {
    if (path === '/admin' && location.pathname === '/admin') return true;
    if (path !== '/admin' && location.pathname.startsWith(path)) return true;
    return false;
  };
  
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <div className="admin-logo">
            <span className="admin-logo-icon">🛋️</span>
            <span className="admin-logo-text">Admin Panel</span>
          </div>
          <div className="admin-logo-sub">МебельТут</div>
        </div>
        
        <nav className="admin-nav">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`admin-nav-item ${isActive(item.path) ? 'active' : ''}`}
            >
              <span className="admin-nav-icon">{item.icon}</span>
              <span className="admin-nav-label">{item.label}</span>
              {isActive(item.path) && <span className="admin-nav-indicator" />}
            </Link>
          ))}
        </nav>
        
        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-back-to-site">
            <span>←</span>
            <span>Вернуться на сайт</span>
          </Link>
        </div>
      </aside>
      
      <main className="admin-main">
        <div className="admin-main-header">
          <div className="admin-header-title">
            <h1>{menuItems.find(item => isActive(item.path))?.label || 'Панель управления'}</h1>
            <p>Управление интернет-магазином МебельТут</p>
          </div>
          <div className="admin-header-user">
            <div className="admin-user-avatar">👤</div>
            <div className="admin-user-info">
              <span className="admin-user-name">Администратор</span>
              <span className="admin-user-role">Главный</span>
            </div>
          </div>
        </div>
        
        <div className="admin-main-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;