// src/components/layout/Sidebar.jsx
import React, { useState } from 'react';

const Sidebar = ({ 
  selectedCategories, 
  setSelectedCategories, 
  selectedSubcategories,
  setSelectedSubcategories,
  priceRange, 
  setPriceRange,
  selectedStyles,
  setSelectedStyles,
  maxPrice,
  categoriesWithSubcategories
}) => {
  const [expandedCategories, setExpandedCategories] = useState({
    'Гостиная': true,
    'Спальня': true,
    'Кухня': true,
    'Кабинет': true
  });

  const styles = ['Премиум', 'Модерн', 'Классик', 'Лофт', 'Сканди', 'Комфорт'];

  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
      const subcats = categoriesWithSubcategories[category];
      setSelectedSubcategories(selectedSubcategories.filter(s => !subcats.includes(s)));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleSubcategoryChange = (subcategory, parentCategory) => {
    if (selectedSubcategories.includes(subcategory)) {
      setSelectedSubcategories(selectedSubcategories.filter(s => s !== subcategory));
    } else {
      setSelectedSubcategories([...selectedSubcategories, subcategory]);
      if (!selectedCategories.includes(parentCategory)) {
        setSelectedCategories([...selectedCategories, parentCategory]);
      }
    }
  };

  const handleStyleChange = (style) => {
    if (selectedStyles.includes(style)) {
      setSelectedStyles(selectedStyles.filter(s => s !== style));
    } else {
      setSelectedStyles([...selectedStyles, style]);
    }
  };

  const handlePriceChange = (e) => {
    setPriceRange(Number(e.target.value));
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSubcategories([]);
    setSelectedStyles([]);
    setPriceRange(maxPrice);
  };

  const toggleCategory = (category) => {
    setExpandedCategories({
      ...expandedCategories,
      [category]: !expandedCategories[category]
    });
  };

  return (
    <div className="filters-sidebar">
      <div className="filters-header">
        <h3>Фильтры</h3>
        <button onClick={clearFilters} className="btn-clear-filters">
          Сбросить
        </button>
      </div>

      <div className="filter-section">
        <h4>Категория</h4>
        <div className="filter-options categories-with-subcategories">
          {Object.entries(categoriesWithSubcategories).map(([category, subcategories]) => (
            <div key={category} className="category-group">
              <label className="filter-checkbox category-checkbox">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                <span className="checkmark"></span>
                <span className="category-name" onClick={() => toggleCategory(category)}>
                  {category}
                  <span className={`arrow ${expandedCategories[category] ? 'expanded' : ''}`}>
                    ▼
                  </span>
                </span>
              </label>
              
              <div className={`subcategories ${expandedCategories[category] ? 'show' : ''}`}>
                {subcategories.map(subcat => (
                  <label key={subcat} className="filter-checkbox subcategory-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedSubcategories.includes(subcat)}
                      onChange={() => handleSubcategoryChange(subcat, category)}
                    />
                    <span className="checkmark"></span>
                    {subcat}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Стиль</h4>
        <div className="filter-options">
          {styles.map(style => (
            <label key={style} className="filter-checkbox">
              <input
                type="checkbox"
                checked={selectedStyles.includes(style)}
                onChange={() => handleStyleChange(style)}
              />
              <span className="checkmark"></span>
              {style}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Цена</h4>
        <div className="price-slider">
          <input
            type="range"
            min="0"
            max={maxPrice}
            step="1000"
            value={priceRange}
            onChange={handlePriceChange}
            className="slider"
          />
          <div className="price-range">
            <span>0 ₽</span>
            <span>{priceRange.toLocaleString()} ₽</span>
          </div>
        </div>
      </div>

      {(selectedCategories.length > 0 || selectedSubcategories.length > 0 || selectedStyles.length > 0 || priceRange < maxPrice) && (
        <div className="active-filters">
          <h4>Активные фильтры:</h4>
          <div className="filter-tags">
            {selectedSubcategories.map(subcat => (
              <span key={subcat} className="filter-tag">
                {subcat}
                <button onClick={() => {
                  for (const [cat, subcats] of Object.entries(categoriesWithSubcategories)) {
                    if (subcats.includes(subcat)) {
                      handleSubcategoryChange(subcat, cat);
                      break;
                    }
                  }
                }}>×</button>
              </span>
            ))}
            {selectedStyles.map(style => (
              <span key={style} className="filter-tag">
                {style}
                <button onClick={() => handleStyleChange(style)}>×</button>
              </span>
            ))}
            {priceRange < maxPrice && (
              <span className="filter-tag">
                до {priceRange.toLocaleString()} ₽
                <button onClick={() => setPriceRange(maxPrice)}>×</button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
