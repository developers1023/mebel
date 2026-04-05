// src/pages/admin/AdminOrders.jsx
import React, { useState } from 'react';
import Button from '../../components/ui/Button';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  
  const handleStatusChange = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };
  
  return (
    <div>
      <h1>Управление заказами</h1>
      
      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📦</div>
          <h3>Нет заказов</h3>
          <p>Здесь будут отображаться все заказы клиентов</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
          {orders.map(order => (
            <div key={order.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3>Заказ #{order.id}</h3>
                <span style={{ 
                  padding: '0.3rem 1rem', 
                  borderRadius: '20px',
                  background: order.status === 'completed' ? '#d4edda' : order.status === 'cancelled' ? '#f8d7da' : '#fff3cd',
                  color: order.status === 'completed' ? '#155724' : order.status === 'cancelled' ? '#721c24' : '#856404'
                }}>
                  {order.status === 'new' ? 'Новый' : order.status === 'processing' ? 'В обработке' : order.status === 'completed' ? 'Выполнен' : 'Отменен'}
                </span>
              </div>
              
              <p><strong>Клиент:</strong> {order.clientName}</p>
              <p><strong>Телефон:</strong> {order.phone}</p>
              <p><strong>Адрес:</strong> {order.address}</p>
              <p><strong>Сумма:</strong> {order.total.toLocaleString()} ₽</p>
              <p><strong>Дата:</strong> {order.date}</p>
              
              <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                <Button variant="secondary" size="small" onClick={() => handleStatusChange(order.id, 'processing')}>
                  В обработку
                </Button>
                <Button variant="success" size="small" onClick={() => handleStatusChange(order.id, 'completed')}>
                  Выполнен
                </Button>
                <Button variant="danger" size="small" onClick={() => handleStatusChange(order.id, 'cancelled')}>
                  Отменить
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;