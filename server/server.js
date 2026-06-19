const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const { connectDB } = require('./db/database');

dotenv.config();

// Connect to Database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// Routes
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Mock Auth Middleware
const authMiddleware = (req, res, next) => {
    // Normally check JWT here
    console.log('Middleware: User authenticated');
    next();
};

// Mock Role Middleware
const adminOnly = (req, res, next) => {
    // Check user role
    console.log('Middleware: Admin access check');
    // if (user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    next();
};

app.get('/api/users', authMiddleware, adminOnly, (req, res) => {
    res.json([
        { id: 1, name: 'John Doe', role: 'admin' },
        { id: 2, name: 'Jane Smith', role: 'teacher' },
        { id: 3, name: 'Bob Johnson', role: 'student' },
    ]);
});

app.get('/api/dashboard', authMiddleware, (req, res) => {
    res.json({
        stats: {
            students: 2845,
            teachers: 142,
            courses: 34
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
