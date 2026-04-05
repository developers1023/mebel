// src/store/useStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const API_URL = 'http://localhost:3001/api';

export const useStore = create(
    persist(
        (set, get) => ({
            // Состояние
            products: [],
            cart: [],
            favorites: [],
            user: null,
            loading: false,
            
            // ========== ТОВАРЫ ==========
            loadProducts: async () => {
                set({ loading: true });
                try {
                    const response = await fetch(`${API_URL}/products`);
                    const products = await response.json();
                    set({ products, loading: false });
                } catch (error) {
                    console.error('Ошибка загрузки товаров:', error);
                    set({ loading: false });
                }
            },
            
            // ========== АУТЕНТИФИКАЦИЯ ==========
            register: async (name, email, password) => {
                try {
                    const response = await fetch(`${API_URL}/register`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ name, email, password })
                    });
                    return await response.json();
                } catch (error) {
                    return { success: false, error: 'Ошибка соединения с сервером' };
                }
            },
            
            login: async (email, password) => {
                try {
                    const response = await fetch(`${API_URL}/login`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email, password })
                    });
                    const result = await response.json();
                    if (result.success) {
                        set({ user: result.user });
                        await get().loadCart(result.user.id);
                        await get().loadFavorites(result.user.id);
                    }
                    return result;
                } catch (error) {
                    return { success: false, error: 'Ошибка соединения с сервером' };
                }
            },
            
            logout: () => {
                set({ user: null, cart: [], favorites: [] });
            },
            
            isAuthenticated: () => !!get().user,
            isAdmin: () => get().user?.role === 'admin',
            
            // ========== КОРЗИНА ==========
            loadCart: async (userId) => {
                try {
                    const response = await fetch(`${API_URL}/cart/${userId}`);
                    const cart = await response.json();
                    set({ cart });
                } catch (error) {
                    console.error('Ошибка загрузки корзины:', error);
                }
            },
            
            addToCart: async (product, options = {}) => {
                const user = get().user;
                if (!user) {
                    alert('Войдите в аккаунт');
                    return;
                }
                
                const selectedColor = options.selectedColor || null;
                const selectedSize = options.selectedSize || null;
                const quantity = options.quantity || 1;
                
                // Определяем картинку цвета
                let img = product.img;
                if (selectedColor && selectedColor.img) {
                    img = selectedColor.img;
                }
                
                try {
                    await fetch(`${API_URL}/cart`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            user_id: user.id,
                            product_id: product.id,
                            quantity: quantity,
                            selected_size: selectedSize,
                            selected_color: selectedColor
                        })
                    });
                    await get().loadCart(user.id);
                } catch (error) {
                    console.error('Ошибка добавления в корзину:', error);
                }
            },
            
            removeFromCart: async (cartId) => {
                const user = get().user;
                if (!user) return;
                try {
                    await fetch(`${API_URL}/cart/${cartId}`, { method: 'DELETE' });
                    await get().loadCart(user.id);
                } catch (error) {
                    console.error('Ошибка удаления из корзины:', error);
                }
            },
            
            updateCartItemQuantity: async (cartId, quantity) => {
                const user = get().user;
                if (!user || quantity < 1) return;
                try {
                    await fetch(`${API_URL}/cart/${cartId}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ quantity })
                    });
                    await get().loadCart(user.id);
                } catch (error) {
                    console.error('Ошибка обновления количества:', error);
                }
            },
            
            clearCart: async () => {
                const user = get().user;
                if (!user) return;
                const cart = get().cart;
                for (const item of cart) {
                    await fetch(`${API_URL}/cart/${item.id}`, { method: 'DELETE' });
                }
                set({ cart: [] });
            },
            
            getCartTotal: () => {
                const cart = get().cart;
                return cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
            },
            
            getCartCount: () => {
                const cart = get().cart;
                return cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
            },
            
            // ========== ИЗБРАННОЕ ==========
            loadFavorites: async (userId) => {
                try {
                    const response = await fetch(`${API_URL}/favorites/${userId}`);
                    const favorites = await response.json();
                    set({ favorites });
                } catch (error) {
                    console.error('Ошибка загрузки избранного:', error);
                }
            },
            
            toggleFavorite: async (product, options = {}) => {
                const user = get().user;
                if (!user) {
                    alert('Войдите в аккаунт');
                    return;
                }
                
                const selectedColor = options.selectedColor || null;
                const selectedSize = options.selectedSize || null;
                
                const isFav = get().favorites.some(f => f.product_id === product.id);
                
                try {
                    if (isFav) {
                        const favItem = get().favorites.find(f => f.product_id === product.id);
                        if (favItem) {
                            await fetch(`${API_URL}/favorites/${favItem.id}`, { method: 'DELETE' });
                        }
                    } else {
                        await fetch(`${API_URL}/favorites`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                user_id: user.id,
                                product_id: product.id,
                                selected_size: selectedSize,
                                selected_color: selectedColor
                            })
                        });
                    }
                    await get().loadFavorites(user.id);
                } catch (error) {
                    console.error('Ошибка изменения избранного:', error);
                }
            },
            
            isFavorite: (productId) => {
                return get().favorites.some(f => f.product_id === productId);
            },
            
            getFavCount: () => get().favorites.length,
            
            removeFromFavorites: async (favId) => {
                const user = get().user;
                if (!user) return;
                await fetch(`${API_URL}/favorites/${favId}`, { method: 'DELETE' });
                await get().loadFavorites(user.id);
            },
            
            // ========== ЗАКАЗЫ ==========
            createOrder: async (orderData) => {
                const user = get().user;
                if (!user) return false;
                
                const cart = get().cart;
                const order = {
                    user_id: user.id,
                    total_price: get().getCartTotal(),
                    address: orderData.address,
                    delivery_method: orderData.delivery,
                    items: cart.map(item => ({
                        id: item.product_id,
                        name: item.name,
                        price: item.price,
                        quantity: item.quantity,
                        selectedSize: item.selected_size,
                        selectedColor: item.selected_color
                    }))
                };
                
                try {
                    const response = await fetch(`${API_URL}/orders`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(order)
                    });
                    const result = await response.json();
                    if (result.success) {
                        await get().loadCart(user.id);
                        return true;
                    }
                    return false;
                } catch (error) {
                    console.error('Ошибка создания заказа:', error);
                    return false;
                }
            },
            
            // ========== ФИЛЬТРЫ ==========
            filters: {
                selectedCategories: [],
                selectedSubcategories: [],
                selectedStyles: [],
                priceRange: 100000
            },
            setFilters: (newFilters) => set((state) => ({
                filters: { ...state.filters, ...newFilters }
            })),
            clearFilters: () => set({
                filters: {
                    selectedCategories: [],
                    selectedSubcategories: [],
                    selectedStyles: [],
                    priceRange: 100000
                }
            }),
        }),
        {
            name: 'mebel-store',
        }
    )
);