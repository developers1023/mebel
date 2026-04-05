// src/pages/admin/AdminCategories.jsx
import React, { useState } from 'react';
import { CATEGORIES, SUBCATEGORIES, STYLES } from '../../assets/products';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const AdminCategories = () => {
  const [categories, setCategories] = useState(CATEGORIES);
  const [subcategories, setSubcategories] = useState(SUBCATEGORIES);
  const [styles, setStyles] = useState(STYLES);
  
  const [newCategory, setNewCategory] = useState('');
  const [newStyle, setNewStyle] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [newSubcategory, setNewSubcategory] = useState('');
  
  const addCategory = () => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setSubcategories({ ...subcategories, [newCategory]: [] });
      setNewCategory('');
    }
  };
  
  const addStyle = () => {
    if (newStyle && !styles.includes(newStyle)) {
      setStyles([...styles, newStyle]);
      setNewStyle('');
    }
  };
  
  const addSubcategory = () => {
    if (selectedCategory && newSubcategory && !subcategories[selectedCategory].includes(newSubcategory)) {
      setSubcategories({
        ...subcategories,
        [selectedCategory]: [...subcategories[selectedCategory], newSubcategory]
      });
      setNewSubcategory('');
    }
  };
  
  return (
    <div>
      <h1>Управление категориями</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '15px' }}>
          <h3>Категории</h3>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <Input
              placeholder="Новая категория"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
            <Button onClick={addCategory}>Добавить</Button>
          </div>
          <ul>
            {categories.map(cat => (
              <li key={cat} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>{cat}</li>
            ))}
          </ul>
        </div>
        
        <div style={{ background: 'white', padding: '2rem', borderRadius: '15px' }}>
          <h3>Стили</h3>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <Input
              placeholder="Новый стиль"
              value={newStyle}
              onChange={(e) => setNewStyle(e.target.value)}
            />
            <Button onClick={addStyle}>Добавить</Button>
          </div>
          <ul>
            {styles.map(style => (
              <li key={style} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>{style}</li>
            ))}
          </ul>
        </div>
      </div>
      
      <div style={{ background: 'white', padding: '2rem', borderRadius: '15px', marginTop: '2rem' }}>
        <h3>Подкатегории</h3>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ flex: 1, padding: '0.8rem', border: '1px solid #ddd', borderRadius: '8px' }}
          >
            <option value="">Выберите категорию</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <Input
            placeholder="Новая подкатегория"
            value={newSubcategory}
            onChange={(e) => setNewSubcategory(e.target.value)}
          />
          <Button onClick={addSubcategory}>Добавить</Button>
        </div>
        
        {selectedCategory && (
          <ul>
            {subcategories[selectedCategory]?.map(sub => (
              <li key={sub} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>{sub}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default AdminCategories;