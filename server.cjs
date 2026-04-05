const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = 3001;

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'mebel_store',
    password: 'karma',  
    port: 5432,
});

app.use(cors());
app.use(express.json());

// ========== ПРОВЕРКА ==========
app.get('/api/check', (req, res) => {
    res.json({ success: true, message: 'Сервер работает!' });
});

// ========== ТОВАРЫ ==========
app.get('/api/products', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM products ORDER BY id');
        res.json(result.rows);
    } catch (error) {
        console.error('❌ Ошибка products:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// ========== РЕГИСТРАЦИЯ ==========
app.post('/api/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
            [name, email, password, 'user']
        );
        res.json({ success: true, user: result.rows[0] });
    } catch (error) {
        res.status(400).json({ success: false, error: 'Email уже существует' });
    }
});

// ========== ВХОД ==========
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await pool.query(
            'SELECT id, name, email, role FROM users WHERE email = $1 AND password = $2',
            [email, password]
        );
        if (result.rows.length > 0) {
            res.json({ success: true, user: result.rows[0] });
        } else {
            res.json({ success: false, error: 'Неверный email или пароль' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: 'Ошибка сервера' });
    }
});

// ========== КОРЗИНА ==========
app.get('/api/cart/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
        const result = await pool.query(
            `SELECT c.*, p.name, p.price, p.img 
             FROM cart c 
             JOIN products p ON c.product_id = p.id 
             WHERE c.user_id = $1`,
            [userId]
        );
        res.json(result.rows);
    } catch (error) {
        console.error('❌ Ошибка получения корзины:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/cart', async (req, res) => {
    const { user_id, product_id, quantity, selected_size, selected_color } = req.body;
    try {
        const existing = await pool.query(
            `SELECT * FROM cart WHERE user_id = $1 AND product_id = $2 
             AND (selected_size = $3 OR (selected_size IS NULL AND $3 IS NULL))`,
            [user_id, product_id, selected_size]
        );
        
        if (existing.rows.length > 0) {
            const newQuantity = existing.rows[0].quantity + quantity;
            await pool.query('UPDATE cart SET quantity = $1 WHERE id = $2', [newQuantity, existing.rows[0].id]);
        } else {
            await pool.query(
                `INSERT INTO cart (user_id, product_id, quantity, selected_size, selected_color) 
                 VALUES ($1, $2, $3, $4, $5)`,
                [user_id, product_id, quantity, selected_size, selected_color]
            );
        }
        res.json({ success: true });
    } catch (error) {
        console.error('❌ Ошибка добавления в корзину:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/cart/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM cart WHERE id = $1', [id]);
        res.json({ success: true });
    } catch (error) {
        console.error('❌ Ошибка удаления из корзины:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/cart/:id', async (req, res) => {
    const { id } = req.params;
    const { quantity } = req.body;
    try {
        await pool.query('UPDATE cart SET quantity = $1 WHERE id = $2', [quantity, id]);
        res.json({ success: true });
    } catch (error) {
        console.error('❌ Ошибка обновления корзины:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// ========== ИЗБРАННОЕ ==========
app.get('/api/favorites/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
        const result = await pool.query(
            `SELECT f.*, p.name, p.price, p.img, p.description, p.category 
             FROM favorites f 
             JOIN products p ON f.product_id = p.id 
             WHERE f.user_id = $1`,
            [userId]
        );
        res.json(result.rows);
    } catch (error) {
        console.error('❌ Ошибка получения избранного:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/favorites', async (req, res) => {
    const { user_id, product_id, selected_size, selected_color } = req.body;
    try {
        const existing = await pool.query(
            `SELECT * FROM favorites WHERE user_id = $1 AND product_id = $2 
             AND (selected_size = $3 OR (selected_size IS NULL AND $3 IS NULL))`,
            [user_id, product_id, selected_size]
        );
        
        if (existing.rows.length === 0) {
            await pool.query(
                `INSERT INTO favorites (user_id, product_id, selected_size, selected_color) 
                 VALUES ($1, $2, $3, $4)`,
                [user_id, product_id, selected_size, selected_color]
            );
        }
        res.json({ success: true });
    } catch (error) {
        console.error('❌ Ошибка добавления в избранное:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/favorites/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM favorites WHERE id = $1', [id]);
        res.json({ success: true });
    } catch (error) {
        console.error('❌ Ошибка удаления из избранного:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// ========== ЗАКАЗЫ ==========
app.post('/api/orders', async (req, res) => {
    const { user_id, total_price, address, delivery_method, items } = req.body;
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        
        const orderResult = await client.query(
            `INSERT INTO orders (user_id, total_price, address, delivery_method, status) 
             VALUES ($1, $2, $3, $4, $5) RETURNING id`,
            [user_id, total_price, address, delivery_method, 'new']
        );
        const orderId = orderResult.rows[0].id;
        
        for (const item of items) {
            await client.query(
                `INSERT INTO order_items (order_id, product_id, product_name, product_price, quantity, selected_size, selected_color) 
                 VALUES ($1, $2, $3, $4, $5, $6, $7)`,
                [orderId, item.id, item.name, item.price, item.quantity, item.selectedSize, item.selectedColor]
            );
        }
        
        await client.query('DELETE FROM cart WHERE user_id = $1', [user_id]);
        
        await client.query('COMMIT');
        res.json({ success: true, orderId });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('❌ Ошибка создания заказа:', error.message);
        res.status(500).json({ error: error.message });
    } finally {
        client.release();
    }
});

app.listen(port, () => {
    console.log(`✅ Сервер запущен на http://localhost:${port}`);
});