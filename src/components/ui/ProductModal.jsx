// src/components/ui/ProductModal.jsx
import React, { useState, useEffect } from 'react';

const ProductModal = ({ product, isOpen, onClose, addToCart, toggleFavorite, isFavorite }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (isOpen && product) {
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      } else {
        setSelectedColor(null);
      }
      setSelectedSize(null);
      setQuantity(1);
      setCurrentImageIndex(0);
    }
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const getCurrentImages = () => {
    if (selectedColor && selectedColor.img) {
      return [selectedColor.img, selectedColor.img2 || selectedColor.img];
    }
    return [product.img, product.img2 || product.img];
  };

  const images = getCurrentImages();

  const getSizes = (category) => {
    if (category === 'Гостиная' || category === 'Кабинет') {
      return ['Стандарт', 'Увеличенный', 'Премиум'];
    } else if (category === 'Спальня') {
      return ['90x200', '140x200', '160x200', '180x200'];
    } else if (category === 'Кухня') {
      return ['4 персоны', '6 персон', '8 персон'];
    }
    return ['Стандарт', 'Увеличенный'];
  };

  const sizes = getSizes(product.category);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Пожалуйста, выберите размер');
      return;
    }
    
    addToCart(product, {
      selectedSize: selectedSize,
      selectedColor: selectedColor,
      quantity: quantity
    });
    onClose();
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product, {
      selectedSize: selectedSize,
      selectedColor: selectedColor
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-v2" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-v2" onClick={onClose}>×</button>

        <div className="modal-body-v2">
          <div className="modal-gallery-v2">
            <div className="main-image-wrapper">
              <img 
                src={images[currentImageIndex]} 
                alt={product.name}
                className="main-modal-image"
              />
            </div>
            <div className="thumbnails-wrapper">
              {images.map((img, index) => (
                <button
                  key={index}
                  className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                  onClick={() => setCurrentImageIndex(index)}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="modal-info-v2">
            <h2 className="modal-title-v2">{product.name}</h2>
            <div className="modal-price-v2">{product.price.toLocaleString()} ₽</div>
            
            <div className="description-box">
              {product.description}
            </div>

            {product.colors && product.colors.length > 0 && (
              <div className="color-section">
                <label className="section-label">Цвет</label>
                <div className="color-options">
                  {product.colors.map((color, idx) => (
                    <button
                      key={idx}
                      className={`color-option ${selectedColor?.code === color.code ? 'active' : ''}`}
                      onClick={() => setSelectedColor(color)}
                    >
                      <span className="color-circle" style={{ backgroundColor: color.code }} />
                      <span className="color-name">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="size-section">
              <label className="section-label">Размер</label>
              <div className="size-options">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-button ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="quantity-section">
              <label className="section-label">Количество</label>
              <div className="quantity-selector">
                <button className="qty-button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  −
                </button>
                <span className="qty-value">{quantity}</span>
                <button className="qty-button" onClick={() => setQuantity(Math.min(10, quantity + 1))}>
                  +
                </button>
              </div>
            </div>

            <div className="modal-buttons-v2">
              <button className="btn-add-to-cart" onClick={handleAddToCart}>
                <span>🛒 ДОБАВИТЬ В КОРЗИНУ</span>
              </button>
              <button className={`btn-favorite-v2 ${isFavorite ? 'active' : ''}`} onClick={handleToggleFavorite}>
                <span>{isFavorite ? '❤️' : '🤍'} В избранное</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;