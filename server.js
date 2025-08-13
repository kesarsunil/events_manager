const express = require('express');
const mysql = require('mysql');
const path = require('path');
const session = require('express-session');
const bcrypt = require('bcrypt');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

// Session configuration
app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

// MySQL Connection Pool
const pool = mysql.createPool({
    connectionLimit: 10,
    host: 'localhost',
    user: 'root',
    password: 'kesar666',
    database: 'kesarsunil'
});
// Test database connection
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database connection error:', err);
        return;
    }
    console.log('✅ Connected to MySQL database!');
    connection.release();
});

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Login route
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    pool.query(
        'SELECT * FROM kes WHERE email = ?',
        [email],
        (err, results) => {
            if (err) {
                console.error('Database error:', err);
                return res.status(500).json({ message: 'Internal server error' });
            }

            if (results.length === 0) {
                return res.status(401).json({ message: 'Invalid email or password' });
            }

            const user = results[0];
            
            // Compare the provided password with the database password
            if (password === user.password) {
                // Set session data
                req.session.isAuthenticated = true;
                req.session.isAdmin = email === '99230041026@klu.ac.in';
                req.session.user = {
                    id: user.id,
                    email: user.email,
                    isAdmin: email === '99230041026@klu.ac.in'
                };

                return res.json({
                    message: 'Login successful',
                    redirectTo: email === '99230041026@klu.ac.in' ? '/admin' : '/dashboard'
                });
            }

            return res.status(401).json({ message: 'Invalid email or password' });
        }
    );
});

// Register route
app.post('/register', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    pool.query(
        'INSERT INTO kes (email, password) VALUES (?, ?)',
        [email, password],
        (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(400).json({ message: 'Email already exists' });
                }
                console.error('Database error:', err);
                return res.status(500).json({ message: 'Internal server error' });
            }

            res.json({ message: 'Registration successful' });
        }
    );
});

// Logout route
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.json({ message: 'Logged out successfully' });
});

app.get('/admin', (req, res) => {
    if (!req.session.isAuthenticated || !req.session.isAdmin) {
        return res.redirect('/');
    }
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.get('/dashboard', (req, res) => {
    if (!req.session.isAuthenticated || req.session.isAdmin) {
        return res.redirect('/');
    }
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
