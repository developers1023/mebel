// src/pages/ContactsPage.jsx
import React from 'react';

const ContactsPage = () => {
  return (
    <div className="contacts-page-simple">
      {/* Заголовок как на странице доставки */}
      <div className="contacts-header">
        <h1>Контакты</h1>
        <p>Мы всегда на связи!</p>
      </div>
      
      {/* ВСЁ ОСТАЛЬНОЕ СОДЕРЖИМОЕ ОСТАЕТСЯ БЕЗ ИЗМЕНЕНИЙ */}
      <div className="page-content">
        <div className="info-grid">
          <div className="info-card">
            <h3>📍 Адрес магазина</h3>
            <p>г. Москва, ул. Лесная, д. 5</p>
            <p>ТЦ "Мебельный", 3 этаж</p>
            <p>м. Белорусская (5 мин. пешком)</p>
          </div>
          
          <div className="info-card">
            <h3>📞 Телефоны</h3>
            <p>📱 +7 (999) 000-00-00</p>
            <p>📱 +7 (999) 111-11-11</p>
            <p>📞 8 (800) 000-00-00 (бесплатно)</p>
          </div>
          
          <div className="info-card">
            <h3>✉️ Email</h3>
            <p>shop@mebeltut.ru</p>
            <p>info@mebeltut.ru</p>
            <p>support@mebeltut.ru</p>
          </div>
          
          <div className="info-card">
            <h3>🕐 Режим работы</h3>
            <p>Пн-Пт: 9:00 - 20:00</p>
            <p>Сб: 10:00 - 18:00</p>
            <p>Вс: 10:00 - 16:00</p>
          </div>
        </div>

        <h3 style={{ marginTop: '2rem' }}>💬 Напишите нам</h3>
        <div className="info-card">
          <p>Есть вопросы? Заполните форму обратной связи, и мы ответим вам в течение часа!</p>
          <form style={{ marginTop: '1rem' }}>
            <input 
              type="text" 
              placeholder="Ваше имя" 
              style={{ width: '100%', padding: '1rem', marginBottom: '1rem', borderRadius: '5px', border: '1px solid #ddd' }}
            />
            <input 
              type="email" 
              placeholder="Ваш email" 
              style={{ width: '100%', padding: '1rem', marginBottom: '1rem', borderRadius: '5px', border: '1px solid #ddd' }}
            />
            <textarea 
              placeholder="Ваше сообщение" 
              rows="4"
              style={{ width: '100%', padding: '1rem', marginBottom: '1rem', borderRadius: '5px', border: '1px solid #ddd' }}
            ></textarea>
            <button className="btn btn-primary" style={{ width: '100%' }}>Отправить сообщение</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;