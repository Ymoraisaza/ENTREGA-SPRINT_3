const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const checkRole = require('../middleware/role.middleware');
const {
    register,
    login,
    profile,
    getAllUsers
} = require('../controller/user.controller');

router.post('/register', register);
router.post('/login', login);
router.get('/profile', auth, profile);
router.get('/all', auth, checkRole('admin'), getAllUsers);

module.exports = router;    