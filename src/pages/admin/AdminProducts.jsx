// src/pages/admin/AdminProducts.jsx
import React, { useState } from 'react';
import { productsData } from '../../assets/products';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const AdminProducts = () => {
  const [products, setProducts] = useState(productsData);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    subcategory: '',
    style: '',
    img: '',
    img2: ''
  });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      id: isEditing ? currentProduct.id : Date.now(),
      ...formData,
      price: Number(formData.price)
    };
    
    if (isEditing) {
      setProducts(products.map(p => p.id === newProduct.id ? newProduct : p));
    } else {
      setProducts([...products, newProduct]);
    }
    
    setIsEditing(false);
    setCurrentProduct(null);
    setShowForm(false);
    setFormData({
      name: '', price: '', description: '', category: '', subcategory: '', style: '', img: '', img2: ''
    });
  };
  
  const handleEdit = (product) => {
    setCurrentProduct(product);
    setFormData({
      name: product.name,
      price: String(product.price),
      description: product.description,
      category: product.category,
      subcategory: product.subcategory,
      style: product.style,
      img: product.img,
      img2: product.img2
    });
    setIsEditing(true);
    setShowForm(true);
  };
  
  const handleDelete = (id) => {
    if (window.confirm('Удалить товар?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };
  
  const categories = ['Гостиная', 'Спальня', 'Кухня', 'Кабинет'];
  const styles = ['Премиум', 'Модерн', 'Классик', 'Лофт', 'Сканди', 'Комфорт'];
  
  return (
    <div className="admin-products">
      <div className="admin-section-header">
        <div>
          <h2>Управление товарами</h2>
          <p>Добавление, редактирование и удаление товаров</p>
        </div>
        <Button variant="primary" onClick={() => {
          setIsEditing(false);
          setShowForm(true);
          setFormData({
            name: '', price: '', description: '', category: '', subcategory: '', style: '', img: '', img2: ''
          });
        }}>
          + Добавить товар
        </Button>
      </div>
      
      {showForm && (
        <div className="admin-form-modal">
          <div className="admin-form-card">
            <div className="form-header">
              <h3>{isEditing ? '✏️ Редактировать товар' : '✨ Новый товар'}</h3>
              <button className="form-close" onClick={() => setShowForm(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <Input
                  label="Название товара"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  label="Цена (₽)"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
                <div className="form-select-group">
                  <label className="input-label">Категория</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input-field"
                    required
                  >
                    <option value="">Выберите категорию</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="form-select-group">
                  <label className="input-label">Подкатегория</label>
                  <input
                    type="text"
                    value={formData.subcategory}
                    onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                    className="input-field"
                    placeholder="Например: Диваны, Кровати..."
                    required
                  />
                </div>
                <div className="form-select-group">
                  <label className="input-label">Стиль</label>
                  <select
                    value={formData.style}
                    onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                    className="input-field"
                    required
                  >
                    <option value="">Выберите стиль</option>
                    {styles.map(style => (
                      <option key={style} value={style}>{style}</option>
                    ))}
                  </select>
                </div>
                <Input
                  label="URL изображения 1"
                  value={formData.img}
                  onChange={(e) => setFormData({ ...formData, img: e.target.value })}
                  required
                />
                <Input
                  label="URL изображения 2 (опционально)"
                  value={formData.img2}
                  onChange={(e) => setFormData({ ...formData, img2: e.target.value })}
                />
                <div className="form-full-width">
                  <label className="input-label">Описание</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="input-field"
                    rows="4"
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
                <Button type="submit" variant="primary">{isEditing ? 'Сохранить' : 'Добавить'}</Button>
                <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Отмена</Button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <div className="products-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Изображение</th>
              <th>Название</th>
              <th>Категория</th>
              <th>Цена</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td className="table-id">#{product.id}</td>
                <td className="table-image">
                  <img src={product.img} alt={product.name} />
                </td>
                <td className="table-name">
                  <strong>{product.name}</strong>
                  <span className="table-sub">{product.subcategory}</span>
                </td>
                <td>
                  <span className="category-badge">{product.category}</span>
                </td>
                <td className="table-price">{product.price.toLocaleString()} ₽</td>
                <td className="table-actions">
                  <button className="action-btn edit" onClick={() => handleEdit(product)}>✏️</button>
                  <button className="action-btn delete" onClick={() => handleDelete(product.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;