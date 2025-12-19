const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

/* =========================
REGISTER USER
========================= */
const register = async (req, res) => {
try {
    const { name, password, role } = req.body;

    if (!name || !password) {
    return res.status(400).json({
        message: 'Name and password are required'
    });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
    name,
    password: hashedPassword,
    role: role || 'student'
    });

    await newUser.save();

    res.status(201).json({
    message: 'User created successfully',
    user: newUser
    });

} catch (error) {
    res.status(500).json({
    message: error.message
    });
}
};

/* =========================
LOGIN USER
========================= */
const login = async (req, res) => {
try {
    const { name, password } = req.body;

    if (!name || !password) {
    return res.status(400).json({
        message: 'Name and password are required'
    });
    }

    const user = await User.findOne({ name });

    if (!user) {
    return res.status(401).json({
        message: 'Invalid credentials'
    });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
    return res.status(401).json({
        message: 'Invalid credentials'
    });
    }

    const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
    );

    res.json({
    message: 'Login successful',
    token
    });

} catch (error) {
    res.status(500).json({
    message: error.message
    });
}
};

/* =========================
USER PROFILE
========================= */
const profile = async (req, res) => {
try {
    const user = await User.findById(req.user.id).select('-password');

    res.json(user);
} catch (error) {
    res.status(500).json({
    message: error.message
    });
}
};

    /* =========================
GET ALL USERS (ADMIN)
========================= */
const getAllUsers = async (req, res) => {
try {
    const users = await User.find().select('-password');
    res.json(users);
} catch (error) {
    res.status(500).json({ message: error.message });
}
};

module.exports = {
    register,
    login,
    profile,
    getAllUsers
};