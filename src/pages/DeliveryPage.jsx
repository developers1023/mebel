// src/pages/DeliveryPage.jsx
import React from 'react';

const DeliveryPage = () => {
  return (
    <div className="delivery-page-simple">
      {/* Заголовок */}
      <div className="delivery-header">
        <h1>Доставка и оплата</h1>
        <p>Быстрая доставка по всей России</p>
      </div>

      <div className="delivery-container">
        {/* 1. Доставка */}
        <div className="delivery-card">
          <div className="card-icon">🚚</div>
          <h2>Доставка</h2>
          
          <div className="delivery-option">
            <div className="option-title">В пределах МКАД</div>
            <div className="option-price">4 500 ₽</div>
            <div className="option-note">Бесплатно при заказе от 10 000 ₽</div>
          </div>
          
          <div className="delivery-option">
            <div className="option-title">За МКАД</div>
            <div className="option-price">от 50 ₽/км</div>
            <div className="option-note">Расстояние × тариф</div>
          </div>
          
          <div className="delivery-note">
            ⏱️ Срок доставки: 5–10 рабочих дней
          </div>
        </div>

        {/* 2. Подъем и сборка */}
        <div className="delivery-card">
          <div className="card-icon">🏗️</div>
          <h2>Подъем и сборка</h2>
          
          <div className="delivery-option">
            <div className="option-title">Подъем на лифте</div>
            <div className="option-price">Бесплатно</div>
          </div>
          
          <div className="delivery-option">
            <div className="option-title">Ручной подъем</div>
            <div className="option-price">500 ₽/этаж</div>
            <div className="option-note">Для крупногабаритных мест</div>
          </div>
          
          <div className="delivery-option">
            <div className="option-title">Сборка мебели</div>
            <div className="option-price">от 1 500 ₽</div>
            <div className="option-note">По согласованию</div>
          </div>
        </div>

        {/* 3. Оплата */}
        <div className="delivery-card">
          <div className="card-icon">💳</div>
          <h2>Способы оплаты</h2>
          
          <div className="payment-methods">
            <div className="payment-item">
              <span className="payment-icon">💵</span>
              <span>Наличные курьеру</span>
            </div>
            <div className="payment-item">
              <span className="payment-icon">💳</span>
              <span>Банковская карта</span>
            </div>
            <div className="payment-item">
              <span className="payment-icon">📱</span>
              <span>Онлайн-оплата на сайте</span>
            </div>
            <div className="payment-item">
              <span className="payment-icon">🏦</span>
              <span>Безналичный расчет</span>
            </div>
          </div>
          
          <div className="delivery-note">
            💳 Рассрочка 0% от банков-партнеров
          </div>
        </div>

        {/* 4. Гарантия - БЕЗ ВЫДЕЛЕНИЯ */}
        <div className="delivery-card">
          <div className="card-icon">🔒</div>
          <h2>Гарантия</h2>
          
          <div className="guarantee-text-simple">
            <p>Гарантия на мебель — <strong>12–24 месяца</strong></p>
            <p>Срок службы — 10 лет</p>
            <p>Возврат товара в течение 14 дней</p>
          </div>
        </div>

        {/* 5. Самовывоз */}
        <div className="delivery-card pickup-card">
          <div className="card-icon">📍</div>
          <h2>Самовывоз</h2>
          
          <div className="pickup-address">
            <p><strong>Адрес склада:</strong></p>
            <p>г. Москва, ул. 5-я Магистральная, д. 6/3</p>
          </div>
          
          <div className="pickup-schedule">
            <div>🕐 Пн–Пт: 9:00–19:00</div>
            <div>📞 +7 (999) 000-00-00</div>
          </div>
          
          <div className="delivery-note">
            ℹ️ Самовывоз после 100% оплаты
          </div>
        </div>

        {/* 6. Бонусная программа */}
        <div className="delivery-card bonus-card">
          <div className="card-icon">🎁</div>
          <h2>Бонусная программа</h2>
          
          <div className="bonus-percent">5%</div>
          <div className="bonus-text">кешбэк на все покупки</div>
          
          <div className="bonus-points">
            <div className="points-item">
              <span className="points-icon">✨</span>
              <span>1 000 ₽ = 50 бонусов</span>
            </div>
            <div className="points-item">
              <span className="points-icon">🎂</span>
              <span>500 бонусов в день рождения</span>
            </div>
            <div className="points-item">
              <span className="points-icon">🎉</span>
              <span>Двойной кешбэк по акциям</span>
            </div>
          </div>
          
          <div className="delivery-note">
            💰 1 бонус = 1 рубль. Бонусами можно оплатить до 30% заказа
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryPage;