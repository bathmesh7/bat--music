const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Temporary in-memory user storage (replace with real DB in production)
const users = [];

// Signup
router.post('/signup', (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }

    // Check if user exists
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
        return res.status(400).json({ error: 'Username already exists' });
    }

    const user = {
        id: uuidv4(),
        username,
        createdAt: new Date().toISOString()
    };

    users.push(user);

    res.status(201).json({
        success: true,
        user: { id: user.id, username: user.username }
    });
});

// Login
router.post('/login', (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }

    let user = users.find(u => u.username === username);

    if (!user) {
        // Auto-create user if doesn't exist (simplified auth)
        user = {
            id: uuidv4(),
            username,
            createdAt: new Date().toISOString()
        };
        users.push(user);
    }

    res.json({
        success: true,
        user: { id: user.id, username: user.username }
    });
});

module.exports = router;
