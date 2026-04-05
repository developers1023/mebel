// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AuthModal from './components/ui/AuthModal';
import CatalogPage from './pages/CatalogPage';
import CartPage from './pages/CartPage';
import FavoritesPage from './pages/FavoritesPage';
import ProfilePage from './pages/ProfilePage';
import AboutPage from './pages/AboutPage';
import ContactsPage from './pages/ContactsPage';
import DeliveryPage from './pages/DeliveryPage';
import HomePage from './pages/HomePage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminCategories from './pages/admin/AdminCategories';
import './App.css';

const AdminRoute = ({ children }) => {
    const isAdmin = useStore((state) => state.isAdmin());
    const isAuthenticated = useStore((state) => state.isAuthenticated());
    
    if (!isAuthenticated) return <Navigate to="/" replace />;
    if (!isAdmin) return <Navigate to="/" replace />;
    return children;
};

function App() {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    
    const user = useStore((state) => state.user);
    const cartCount = useStore((state) => state.getCartCount());
    const favCount = useStore((state) => state.getFavCount());
    const loadProducts = useStore((state) => state.loadProducts);
    
    useEffect(() => {
        loadProducts();
    }, []);
    
    return (
        <Router>
            <div className="App">
                <Header 
                    cartCount={cartCount} 
                    favCount={favCount} 
                    onAuthClick={() => setIsAuthModalOpen(true)}
                    isAuthenticated={!!user}
                    user={user}
                />
                <div className="content">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/catalog" element={<CatalogPage />} />
                        <Route path="/cart" element={<CartPage />} />
                        <Route path="/favorites" element={<FavoritesPage />} />
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/contacts" element={<ContactsPage />} />
                        <Route path="/delivery" element={<DeliveryPage />} />
                        <Route path="/admin" element={
                            <AdminRoute>
                                <AdminLayout />
                            </AdminRoute>
                        }>
                            <Route index element={<AdminDashboard />} />
                            <Route path="products" element={<AdminProducts />} />
                            <Route path="orders" element={<AdminOrders />} />
                            <Route path="categories" element={<AdminCategories />} />
                        </Route>
                    </Routes>
                </div>
                <Footer />
            </div>
            <AuthModal 
                isOpen={isAuthModalOpen} 
                onClose={() => setIsAuthModalOpen(false)} 
            />
        </Router>
    );
}

export default App;