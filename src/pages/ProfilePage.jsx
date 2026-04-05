import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const ProfilePage = () => {
  const user = useStore((state) => state.user);
  const login = useStore((state) => state.login);
  const logout = useStore((state) => state.logout);
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });
  
  const handleSave = () => {
    login({ ...user, ...formData });
    setIsEditing(false);
  };
  
  if (!user) {
    return (
      <div>
        <div className="page-header">
          <h2>👤 Личный кабинет</h2>
          <p>Войдите в аккаунт</p>
        </div>
        <div className="profile-card" style={{ textAlign: 'center' }}>
          <p>Вы не авторизованы</p>
          <Button variant="primary" style={{ marginTop: '1rem' }}>Войти</Button>
        </div>
      </div>
    );
  }
  
  return (
    <div>
      <div className="page-header">
        <h2>👤 Личный кабинет</h2>
        <p>Управление вашим аккаунтом</p>
      </div>
      
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar">👤</div>
          <h3>{user.name}</h3>
          <p style={{ color: '#666' }}>{user.email}</p>
        </div>
        
        <div className="profile-info">
          {isEditing ? (
            <>
              <Input label="Имя" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              <Input label="Телефон" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
              <Input label="Адрес доставки" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
              <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                <Button variant="primary" onClick={handleSave}>Сохранить</Button>
                <Button variant="secondary" onClick={() => setIsEditing(false)}>Отмена</Button>
              </div>
            </>
          ) : (
            <>
              <p><strong>📞 Телефон:</strong> <span>{user.phone || 'Не указан'}</span></p>
              <p><strong>📍 Адрес доставки:</strong> <span>{user.address || 'Не указан'}</span></p>
              <p><strong>📅 Дата регистрации:</strong> <span>15 января 2024</span></p>
              <p><strong>🛍️ Всего заказов:</strong> <span>12</span></p>
              <p><strong>🎁 Бонусные баллы:</strong> <span>2 450 ₽</span></p>
              <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                <Button variant="primary" onClick={() => setIsEditing(true)}>Редактировать профиль</Button>
                <Button variant="secondary">История заказов</Button>
                <Button variant="danger" onClick={logout}>Выйти</Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;