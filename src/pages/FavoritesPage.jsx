// src/pages/FavoritesPage.jsx
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import Button from '../components/ui/Button';
import ProductModal from '../components/ui/ProductModal';

const FavoritesPage = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const favorites = useStore((state) => state.favorites);
    const addToCart = useStore((state) => state.addToCart);
    const removeFromFavorites = useStore((state) => state.removeFromFavorites);
    const toggleFavorite = useStore((state) => state.toggleFavorite);
    
    const openModal = (product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };
    
    const closeModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedProduct(null), 300);
        document.body.style.overflow = 'unset';
    };
    
    if (!favorites || favorites.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">🤍</div>
                <h3>Список избранного пуст</h3>
                <p>Добавляйте понравившиеся товары, нажимая на сердечко</p>
            </div>
        );
    }
    
    return (
        <div>
            <h2 className="section-title">❤️ Избранное</h2>
            <p className="section-subtitle">Товаров: {favorites.length}</p>
            
            <div className="products-grid">
                {favorites.map(item => {
                    const product = {
                        id: item.product_id,
                        name: item.name,
                        price: item.price,
                        description: item.description,
                        category: item.category,
                        img: item.img,
                        colors: item.colors
                    };
                    
                    return (
                        <div key={item.id} className="card" onClick={() => openModal(product)}>
                            <div className="card-image-wrapper">
                                <img src={item.img} alt={item.name} className="card-image" />
                            </div>
                            <div className="card-content">
                                <div style={{ fontSize: '0.85rem', color: '#FFB800', marginBottom: '0.5rem' }}>
                                    {item.category}
                                </div>
                                <h3>{item.name}</h3>
                                <div className="favorite-item-options">
                                    {item.selected_size && (
                                        <div className="fav-option">
                                            <span className="option-icon">📏</span>
                                            <span className="option-value">{item.selected_size}</span>
                                        </div>
                                    )}
                                    {item.selected_color && (
                                        <div className="fav-option">
                                            <span className="option-icon">🎨</span>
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
                                <p className="card-description">{item.description}</p>
                                <div className="card-price">{item.price.toLocaleString()} ₽</div>
                                <div className="card-buttons" onClick={(e) => e.stopPropagation()}>
                                    <Button variant="primary" onClick={() => addToCart(product, {
                                        selectedSize: item.selected_size,
                                        selectedColor: item.selected_color,
                                        quantity: 1
                                    })}>
                                        В корзину
                                    </Button>
                                    <Button variant="danger" onClick={() => removeFromFavorites(item.id)}>
                                        Удалить
                                    </Button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            
            <ProductModal
                product={selectedProduct}
                isOpen={isModalOpen}
                onClose={closeModal}
                addToCart={addToCart}
                toggleFavorite={toggleFavorite}
                isFavorite={false}
            />
        </div>
    );
};

export default FavoritesPage;