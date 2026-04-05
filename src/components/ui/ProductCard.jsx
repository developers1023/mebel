// src/components/ui/ProductCard.jsx
import React, { useState } from 'react';
import Button from './Button';

const ProductCard = ({ product, onOpenModal, onAddToCart, onToggleFavorite, isFavorite }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  
  const handleColorSelect = (color, e) => {
    e.stopPropagation();
    setSelectedColor(color);
  };
  
  const currentImg = selectedColor?.img || product.img;
  
  const handleAddClick = (e) => {
    e.stopPropagation();
    onAddToCart(product, { 
      selectedColor: selectedColor,
      selectedSize: null
    });
  };
  
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(product, { 
      selectedColor: selectedColor,
      selectedSize: null
    });
  };
  
  return (
    <div className="card" onClick={() => onOpenModal(product)}>
      <div className="card-image-wrapper">
        <img src={currentImg} alt={product.name} className="card-image" />
      </div>
      <div className="card-content">
        <div style={{ fontSize: '0.85rem', color: '#FFB800', marginBottom: '0.5rem' }}>
          {product.category}
        </div>
        <h3>{product.name}</h3>
        <p className="card-description">{product.description}</p>
        <div className="card-price">{product.price.toLocaleString()} ₽</div>
        
        {product.colors && product.colors.length > 0 && (
          <div className="product-color-selector">
            <span className="color-label">Цвет:</span>
            <div className="color-dots">
              {product.colors.map((color, idx) => (
                <button
                  key={idx}
                  className={`color-dot ${selectedColor?.code === color.code ? 'active' : ''}`}
                  style={{ backgroundColor: color.code }}
                  onClick={(e) => handleColorSelect(color, e)}
                  title={color.name}
                />
              ))}
            </div>
          </div>
        )}
        
        <div className="card-buttons">
          <Button variant="primary" onClick={handleAddClick}>
            В корзину
          </Button>
          <Button 
            variant={isFavorite ? "secondary active" : "secondary"} 
            onClick={handleFavoriteClick}
          >
            {isFavorite ? '❤️' : '🤍'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;