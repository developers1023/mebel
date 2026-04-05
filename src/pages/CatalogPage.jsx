// src/pages/CatalogPage.jsx
import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { SUBCATEGORIES } from '../assets/products';
import ProductCard from '../components/ui/ProductCard';
import Sidebar from '../components/layout/Sidebar';
import Pagination from '../components/ui/Pagination';
import ProductModal from '../components/ui/ProductModal';

const CatalogPage = () => {
    const [showFilters, setShowFilters] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    
    const productsPerPage = 12;
    const maxPrice = 100000;
    
    const products = useStore((state) => state.products);
    const loading = useStore((state) => state.loading);
    const addToCart = useStore((state) => state.addToCart);
    const toggleFavorite = useStore((state) => state.toggleFavorite);
    const isFavorite = useStore((state) => state.isFavorite);
    const filters = useStore((state) => state.filters);
    const setFilters = useStore((state) => state.setFilters);
    
    const { selectedCategories, selectedSubcategories, selectedStyles, priceRange } = filters;
    
    const filteredProducts = products.filter(product => {
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const subcategoryMatch = selectedSubcategories.length === 0 || selectedSubcategories.includes(product.subcategory);
        const styleMatch = selectedStyles.length === 0 || selectedStyles.includes(product.style);
        const priceMatch = product.price <= priceRange;
        return categoryMatch && subcategoryMatch && styleMatch && priceMatch;
    });
    
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
    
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
    
    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategories, selectedSubcategories, selectedStyles, priceRange]);
    
    if (loading && products.length === 0) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>Загрузка товаров...</div>;
    }
    
    return (
        <div className="catalog-page">
            <h2 className="section-title">Каталог мебели</h2>
            <p className="section-subtitle">
                У нас вы найдете мебель на любой вкус и кошелек
                <span style={{ display: 'block', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                    Найдено: {filteredProducts.length} товаров
                </span>
            </p>
            
            <button className="btn-mobile-filters" onClick={() => setShowFilters(!showFilters)}>
                {showFilters ? '✕ Закрыть фильтры' : '☰ Фильтры'}
            </button>
            
            <div className="catalog-layout">
                <div className={`filters-wrapper ${showFilters ? 'show' : ''}`}>
                    <Sidebar
                        selectedCategories={selectedCategories}
                        setSelectedCategories={(value) => setFilters({ selectedCategories: value })}
                        selectedSubcategories={selectedSubcategories}
                        setSelectedSubcategories={(value) => setFilters({ selectedSubcategories: value })}
                        priceRange={priceRange}
                        setPriceRange={(value) => setFilters({ priceRange: value })}
                        selectedStyles={selectedStyles}
                        setSelectedStyles={(value) => setFilters({ selectedStyles: value })}
                        maxPrice={maxPrice}
                        categoriesWithSubcategories={SUBCATEGORIES}
                    />
                </div>
                
                <div className="products-wrapper">
                    {currentProducts.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-state-icon">🔍</div>
                            <h3>Товары не найдены</h3>
                            <p>Попробуйте изменить параметры фильтров</p>
                        </div>
                    ) : (
                        <>
                            <div className="products-grid">
                                {currentProducts.map(product => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onOpenModal={openModal}
                                        onAddToCart={addToCart}
                                        onToggleFavorite={toggleFavorite}
                                        isFavorite={isFavorite(product.id)}
                                    />
                                ))}
                            </div>
                            
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                            
                            <div style={{ textAlign: 'center', color: '#666', marginTop: '1rem', fontSize: '0.9rem' }}>
                                Показано {indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, filteredProducts.length)} из {filteredProducts.length} товаров
                            </div>
                        </>
                    )}
                </div>
            </div>
            
            <ProductModal
                product={selectedProduct}
                isOpen={isModalOpen}
                onClose={closeModal}
                addToCart={addToCart}
                toggleFavorite={toggleFavorite}
                isFavorite={selectedProduct ? isFavorite(selectedProduct.id) : false}
            />
        </div>
    );
};

export default CatalogPage;