// src/pages/HomePage.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

const heroSettings = {
    backgroundImage: "/fon1.jpg",
    overlay: 0.4,
    textColor: "#ffffff",
    title: "Создайте уют в вашем доме",
    subtitle: "Более 100 видов мебели премиум качества по доступным ценам",
    buttonText: "Смотреть каталог"
};

const categoryImages = {
    livingRoom: "/f3.png",
    bedroom: "/f1.png",
    kitchen: "/f2.png",
};

const featureIcons = {
    delivery: "/icons/dost.png",
    warranty: "/icons/kach.png",
    price: "/icons/mani.png",
    assembly: "/icons/sbor.png"
};

const HomePage = () => {
    const navigate = useNavigate();
    const setFilters = useStore((state) => state.setFilters);
    const clearFilters = useStore((state) => state.clearFilters);
    
    const handleCategoryClick = (category) => {
        clearFilters();
        setFilters({ selectedCategories: [category] });
        navigate('/catalog');
    };
    
    return (
        <div className="home-page">
            <section 
                className="hero-fullwidth"
                style={{ backgroundImage: `url(${heroSettings.backgroundImage})` }}
            >
                <div className="hero-overlay" style={{ backgroundColor: `rgba(0, 0, 0, ${heroSettings.overlay})` }} />
                <div className="hero-content" style={{ color: heroSettings.textColor }}>
                    <h1>{heroSettings.title}</h1>
                    <p>{heroSettings.subtitle}</p>
                    <Link to="/catalog" className="hero-btn">{heroSettings.buttonText}</Link>
                </div>
            </section>

            <div className="features">
                <div className="feature-card">
                    <div className="feature-icon">
                        <img src={featureIcons.delivery} alt="Доставка" className="feature-icon-img" />
                    </div>
                    <h3>Быстрая доставка</h3>
                    <p>Доставим за 1-3 дня по всей России. Бесплатно при заказе от 30 000 ₽</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">
                        <img src={featureIcons.warranty} alt="Гарантия" className="feature-icon-img" />
                    </div>
                    <h3>Гарантия качества</h3>
                    <p>Гарантия на всю мебель до 5 лет. Только проверенные производители</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">
                        <img src={featureIcons.price} alt="Цена" className="feature-icon-img" />
                    </div>
                    <h3>Лучшие цены</h3>
                    <p>Скидки до 30% и рассрочка 0%. Найдем дешевле - сделаем скидку!</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">
                        <img src={featureIcons.assembly} alt="Сборка" className="feature-icon-img" />
                    </div>
                    <h3>Сборка и установка</h3>
                    <p>Профессиональная сборка мебели. Гарантия на работы 1 год</p>
                </div>
            </div>

            <h2 className="section-title">Популярные категории</h2>
            <p className="section-subtitle">Выберите мебель для любой комнаты</p>
            
            <div className="products-grid">
                <div className="card" onClick={() => handleCategoryClick('Гостиная')}>
                    <img src={categoryImages.livingRoom} alt="Гостиная" className="card-image" />
                    <div className="card-content">
                        <h3>Гостиная</h3>
                        <p className="card-description">Диваны, кресла, шкафы и тумбы</p>
                        <div className="card-price">от 5 000 ₽</div>
                        <div className="btn btn-primary" style={{ textAlign: 'center' }}>Смотреть</div>
                    </div>
                </div>
                
                <div className="card" onClick={() => handleCategoryClick('Спальня')}>
                    <img src={categoryImages.bedroom} alt="Спальня" className="card-image" />
                    <div className="card-content">
                        <h3>Спальня</h3>
                        <p className="card-description">Кровати, шкафы, комоды</p>
                        <div className="card-price">от 8 000 ₽</div>
                        <div className="btn btn-primary" style={{ textAlign: 'center' }}>Смотреть</div>
                    </div>
                </div>
                
                <div className="card" onClick={() => handleCategoryClick('Кухня')}>
                    <img src={categoryImages.kitchen} alt="Кухня" className="card-image" />
                    <div className="card-content">
                        <h3>Кухня</h3>
                        <p className="card-description">Столы, стулья, кухонные гарнитуры</p>
                        <div className="card-price">от 6 000 ₽</div>
                        <div className="btn btn-primary" style={{ textAlign: 'center' }}>Смотреть</div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '4rem' }}>
                <h2 className="section-title">Популярные товары</h2>
                <p className="section-subtitle">Самые востребованные модели этого месяца</p>
                
                <div className="products-grid" style={{ marginTop: '2rem' }}>
                    <div className="card" onClick={() => navigate('/catalog')}>
                        <img src="/1.png" alt="Хит продаж 1" className="card-image" />
                        <div className="card-content">
                            <div style={{ fontSize: '0.85rem', color: '#FFB800', marginBottom: '0.5rem' }}>Гостиная</div>
                            <h3>Диван 'Премиум'</h3>
                            <p className="card-description">Угловой диван с ортопедическими подушками</p>
                            <div className="card-price">45 000 ₽</div>
                            <div className="btn btn-primary" style={{ textAlign: 'center' }}>Подробнее</div>
                        </div>
                    </div>
                    
                    <div className="card" onClick={() => navigate('/catalog')}>
                        <img src="/31.png" alt="Хит продаж 2" className="card-image" />
                        <div className="card-content">
                            <div style={{ fontSize: '0.85rem', color: '#FFB800', marginBottom: '0.5rem' }}>Спальня</div>
                            <h3>Кровать 'Dream'</h3>
                            <p className="card-description">Двуспальная кровать с мягким изголовьем</p>
                            <div className="card-price">52 000 ₽</div>
                            <div className="btn btn-primary" style={{ textAlign: 'center' }}>Подробнее</div>
                        </div>
                    </div>
                    
                    <div className="card" onClick={() => navigate('/catalog')}>
                        <img src="/56.png" alt="Хит продаж 3" className="card-image" />
                        <div className="card-content">
                            <div style={{ fontSize: '0.85rem', color: '#FFB800', marginBottom: '0.5rem' }}>Кухня</div>
                            <h3>Стол обеденный 'Сканди'</h3>
                            <p className="card-description">Деревянный стол на 6 персон</p>
                            <div className="card-price">22 000 ₽</div>
                            <div className="btn btn-primary" style={{ textAlign: 'center' }}>Подробнее</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;