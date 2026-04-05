// src/pages/admin/AdminDashboard.jsx
import React from 'react';
import { useStore } from '../../store/useStore';
import { productsData } from '../../assets/products';

const AdminDashboard = () => {
  const cart = useStore((state) => state.cart);
  const favorites = useStore((state) => state.favorites);
  
  const stats = {
    totalProducts: productsData.length,
    totalInCart: cart.length,
    totalFavorites: favorites.length,
    categoriesCount: {
      'Гостиная': productsData.filter(p => p.category === 'Гостиная').length,
      'Спальня': productsData.filter(p => p.category === 'Спальня').length,
      'Кухня': productsData.filter(p => p.category === 'Кухня').length,
      'Кабинет': productsData.filter(p => p.category === 'Кабинет').length,
    }
  };
  
  const popularCategory = Object.entries(stats.categoriesCount)
    .sort((a, b) => b[1] - a[1])[0];
  
  return (
    <div className="admin-dashboard">
      <div className="stats-grid">
        <div className="stat-card stat-card-primary">
          <div className="stat-icon">🛋️</div>
          <div className="stat-info">
            <h3>{stats.totalProducts}</h3>
            <p>Всего товаров</p>
          </div>
          <div className="stat-trend">+12 за месяц</div>
        </div>
        
        <div className="stat-card stat-card-success">
          <div className="stat-icon">🛒</div>
          <div className="stat-info">
            <h3>{stats.totalInCart}</h3>
            <p>В корзинах</p>
          </div>
          <div className="stat-trend">+3 сегодня</div>
        </div>
        
        <div className="stat-card stat-card-warning">
          <div className="stat-icon">❤️</div>
          <div className="stat-info">
            <h3>{stats.totalFavorites}</h3>
            <p>В избранном</p>
          </div>
          <div className="stat-trend">+8 за неделю</div>
        </div>
        
        <div className="stat-card stat-card-info">
          <div className="stat-icon">🏆</div>
          <div className="stat-info">
            <h3>{popularCategory[0]}</h3>
            <p>Популярная категория</p>
          </div>
          <div className="stat-trend">{popularCategory[1]} товаров</div>
        </div>
      </div>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h3>📊 Категории товаров</h3>
            <span className="card-badge">Распределение</span>
          </div>
          <div className="category-stats">
            {Object.entries(stats.categoriesCount).map(([category, count]) => {
              const percent = (count / stats.totalProducts * 100).toFixed(1);
              return (
                <div key={category} className="category-item">
                  <div className="category-info">
                    <span className="category-name">{category}</span>
                    <span className="category-count">{count} товаров</span>
                  </div>
                  <div className="category-bar">
                    <div className="category-bar-fill" style={{ width: `${percent}%` }} />
                  </div>
                  <span className="category-percent">{percent}%</span>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="dashboard-card">
          <div className="card-header">
            <h3>⚡ Быстрые действия</h3>
            <span className="card-badge">Администрирование</span>
          </div>
          <div className="quick-actions">
            <button className="quick-action-btn" onClick={() => window.location.href = '/admin/products'}>
              <span>➕</span>
              <span>Добавить товар</span>
            </button>
            <button className="quick-action-btn" onClick={() => window.location.href = '/admin/orders'}>
              <span>📋</span>
              <span>Просмотр заказов</span>
            </button>
            <button className="quick-action-btn" onClick={() => window.location.href = '/admin/categories'}>
              <span>📁</span>
              <span>Управление категориями</span>
            </button>
          </div>
        </div>
      </div>
      
      <div className="dashboard-card full-width">
        <div className="card-header">
          <h3>📈 Последние действия</h3>
          <span className="card-badge">Активность</span>
        </div>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">➕</div>
            <div className="activity-info">
              <p>Добавлен новый товар</p>
              <span>Диван 'Премиум'</span>
            </div>
            <div className="activity-time">Только что</div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">🛒</div>
            <div className="activity-info">
              <p>Новый заказ</p>
              <span>Заказ #1245 на сумму 45 000 ₽</span>
            </div>
            <div className="activity-time">5 минут назад</div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">❤️</div>
            <div className="activity-info">
              <p>Добавлено в избранное</p>
              <span>Кресло 'Модерн'</span>
            </div>
            <div className="activity-time">1 час назад</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;