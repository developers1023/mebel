// src/pages/CartPage.jsx
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import Button from '../components/ui/Button';
import CheckoutModal from '../components/ui/CheckoutModal';

const CartPage = () => {
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    
    const cart = useStore((state) => state.cart);
    const removeFromCart = useStore((state) => state.removeFromCart);
    const updateCartItemQuantity = useStore((state) => state.updateCartItemQuantity);
    const createOrder = useStore((state) => state.createOrder);
    const getCartTotal = useStore((state) => state.getCartTotal);
    const user = useStore((state) => state.user);
    
    const total = getCartTotal();
    const freeDeliveryThreshold = 30000;
    const needMore = freeDeliveryThreshold - total;
    
    const handleCheckout = async (orderData) => {
        console.log('📦 Оформление заказа:', orderData);
        console.log('👤 Пользователь:', user);
        console.log('💰 Сумма:', total);
        console.log('🛒 Корзина:', cart);
        
        if (!user) {
            alert('Войдите в аккаунт для оформления заказа');
            setIsCheckoutOpen(false);
            return;
        }
        
        if (cart.length === 0) {
            alert('Корзина пуста');
            setIsCheckoutOpen(false);
            return;
        }
        
        const success = await createOrder(orderData);
        if (success) {
            alert(`✅ Заказ оформлен! Сумма: ${total.toLocaleString()} ₽\nСпособ доставки: ${orderData.delivery === 'courier' ? 'Курьером' : 'Самовывоз'}\nАдрес: ${orderData.address}`);
            setIsCheckoutOpen(false);
        } else {
            alert('❌ Ошибка при оформлении заказа. Попробуйте позже.');
        }
    };
    
    if (!cart || cart.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">🛒</div>
                <h3>Корзина пуста</h3>
                <p>Добавьте товары из каталога</p>
            </div>
        );
    }
    
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    return (
        <div>
            <h2 className="section-title">🛒 Ваша корзина</h2>
            <p className="section-subtitle">Товаров: {totalItems}</p>
            
            <div className="cart-items">
                {cart.map(item => {
                    const quantity = item.quantity || 1;
                    const itemTotal = (item.price || 0) * quantity;
                    
                    return (
                        <div key={item.id} className="cart-item">
                            <div className="cart-item-info">
                                <img src={item.img} alt={item.name} className="cart-item-image" />
                                <div className="cart-item-details">
                                    <h3>{item.name}</h3>
                                    <div className="cart-item-options">
                                        {item.selected_size && (
                                            <div className="cart-option">
                                                <span className="option-icon">📏</span>
                                                <span className="option-label">Размер:</span>
                                                <span className="option-value">{item.selected_size}</span>
                                            </div>
                                        )}
                                        {item.selected_color && (
                                            <div className="cart-option">
                                                <span className="option-icon">🎨</span>
                                                <span className="option-label">Цвет:</span>
                                                <span className="option-value">
                                                    <span 
                                                        className="color-preview" 
                                                        style={{ backgroundColor: item.selected_color.code || '#ccc' }}
                                                    />
                                                    {item.selected_color.name || 'Цвет'}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="cart-item-price">{item.price.toLocaleString()} ₽ / шт</p>
                                </div>
                            </div>
                            
                            <div className="cart-item-controls">
                                <div className="cart-quantity">
                                    <button className="qty-btn" onClick={() => updateCartItemQuantity(item.id, quantity - 1)}>
                                        −
                                    </button>
                                    <span className="qty-number">{quantity}</span>
                                    <button className="qty-btn" onClick={() => updateCartItemQuantity(item.id, quantity + 1)}>
                                        +
                                    </button>
                                </div>
                                <div className="cart-item-total">
                                    {itemTotal.toLocaleString()} ₽
                                </div>
                                <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>
                                    Удалить
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
            
            <div className="cart-summary">
                <h3>Итого к оплате:</h3>
                <div className="total-price">{total.toLocaleString()} ₽</div>
                <p style={{ color: '#4a5568', marginBottom: '1rem' }}>
                    {total >= freeDeliveryThreshold 
                        ? '✅ Бесплатная доставка!' 
                        : `💡 Добавьте товаров еще на ${needMore.toLocaleString()} ₽ для бесплатной доставки`}
                </p>
                <Button variant="primary" onClick={() => setIsCheckoutOpen(true)} className="full-width">
                    Оформить заказ
                </Button>
            </div>
            
            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                onSubmit={handleCheckout}
                total={total}
            />
        </div>
    );
};

export default CartPage;