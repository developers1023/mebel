// src/components/ui/CheckoutModal.jsx
import React, { useState } from 'react';
import Button from './Button';

const CheckoutModal = ({ isOpen, onClose, onSubmit, total }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    delivery: 'courier'
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('📝 Отправка формы:', formData);
    onSubmit(formData);
  };

  const deliveryCost = formData.delivery === 'courier' ? 500 : 0;
  const finalTotal = total + deliveryCost;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-v2" style={{ maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-v2" onClick={onClose}>×</button>
        
        <div style={{ padding: '40px' }}>
          <h2 style={{ marginBottom: '10px', textAlign: 'center' }}>Оформление заказа</h2>
          <p style={{ marginBottom: '30px', color: '#8B6F5C', textAlign: 'center' }}>
            Сумма заказа: {total.toLocaleString()} ₽
            {deliveryCost > 0 && <span> + доставка {deliveryCost.toLocaleString()} ₽</span>}
            <br />
            <strong>Итого: {finalTotal.toLocaleString()} ₽</strong>
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className="checkout-field">
              <label>Ваше имя *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Иван Иванов"
              />
            </div>
            
            <div className="checkout-field">
              <label>Телефон *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+7 (999) 123-45-67"
              />
            </div>
            
            <div className="checkout-field">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="ivan@mail.ru"
              />
            </div>
            
            <div className="checkout-field">
              <label>Адрес доставки *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="г. Москва, ул. Примерная, д. 1, кв. 1"
              />
            </div>
            
            <div className="checkout-delivery">
              <label>Способ доставки</label>
              <div className="delivery-options">
                <label className="delivery-option">
                  <input
                    type="radio"
                    name="delivery"
                    value="courier"
                    checked={formData.delivery === 'courier'}
                    onChange={handleChange}
                  />
                  <span>Курьерская доставка (500 ₽)</span>
                </label>
                <label className="delivery-option">
                  <input
                    type="radio"
                    name="delivery"
                    value="pickup"
                    checked={formData.delivery === 'pickup'}
                    onChange={handleChange}
                  />
                  <span>Самовывоз (бесплатно)</span>
                </label>
              </div>
            </div>
            
            <Button variant="primary" type="submit" className="full-width" style={{ marginTop: '20px' }}>
              Подтвердить заказ
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;