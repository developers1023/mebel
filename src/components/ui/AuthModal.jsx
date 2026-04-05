// src/components/ui/AuthModal.jsx
import React, { useState } from 'react';
import Button from './Button';
import Input from './Input';
import { useStore } from '../../store/useStore';

const AuthModal = ({ isOpen, onClose }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    
    const login = useStore((state) => state.login);
    const register = useStore((state) => state.register);
    
    if (!isOpen) return null;
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        
        if (isLogin) {
            const result = await login(email, password);
            if (result.success) {
                setSuccess('Вход выполнен успешно!');
                setTimeout(() => {
                    onClose();
                    setEmail('');
                    setPassword('');
                }, 1000);
            } else {
                setError(result.error || 'Неверный email или пароль');
            }
        } else {
            if (!name.trim()) {
                setError('Введите имя');
                return;
            }
            const result = await register(name, email, password);
            if (result.success) {
                setSuccess('Регистрация прошла успешно! Теперь войдите в аккаунт.');
                setTimeout(() => {
                    setIsLogin(true);
                    setSuccess('');
                    setName('');
                    setEmail('');
                    setPassword('');
                }, 2000);
            } else {
                setError(result.error || 'Ошибка регистрации');
            }
        }
    };
    
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content-v2" style={{ maxWidth: '500px' }} onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-v2" onClick={onClose}>×</button>
                
                <div style={{ padding: '40px' }}>
                    <h2 style={{ marginBottom: '10px', textAlign: 'center' }}>
                        {isLogin ? 'Вход в аккаунт' : 'Регистрация'}
                    </h2>
                    <p style={{ textAlign: 'center', color: '#4a5568', marginBottom: '30px', fontSize: '0.85rem' }}>
                        {isLogin ? 'Введите email и пароль для входа' : 'Создайте аккаунт для покупок'}
                    </p>
                    
                    {error && (
                        <div style={{ background: '#fee2e2', color: '#dc2626', padding: '0.8rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem' }}>
                            {error}
                        </div>
                    )}
                    
                    {success && (
                        <div style={{ background: '#d4edda', color: '#155724', padding: '0.8rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem' }}>
                            {success}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit}>
                        {!isLogin && (
                            <Input
                                label="Имя"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                placeholder="Ваше имя"
                            />
                        )}
                        
                        <Input
                            type="email"
                            label="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="example@mail.ru"
                        />
                        
                        <Input
                            type="password"
                            label="Пароль"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="••••••••"
                        />
                        
                        <Button variant="primary" type="submit" className="full-width" style={{ marginTop: '1rem' }}>
                            {isLogin ? 'Войти' : 'Зарегистрироваться'}
                        </Button>
                    </form>
                    
                    <div style={{ textAlign: 'center', marginTop: '20px' }}>
                        <button
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError('');
                                setSuccess('');
                            }}
                            className="btn-link"
                            style={{ background: 'none', border: 'none', color: '#FFB800', cursor: 'pointer' }}
                        >
                            {isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
                        </button>
                    </div>
                    
                    <div style={{ textAlign: 'center', marginTop: '15px', fontSize: '0.7rem', color: '#4a5568' }}>
                        <p>Тестовые данные:</p>
                        <p>Админ: admin@mail.ru / admin123</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;