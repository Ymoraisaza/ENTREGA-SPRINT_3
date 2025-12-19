const express = require('express');
const router = express.Router();
const { createPost, getPosts, reactToPost, deletePost } = require('../controller/post.controller');
const auth = require('../middleware/auth.middleware');

// Definimos la ruta para crear publicaciones
// Usamos 'auth' porque el requisito dice que los usuarios deben estar registrados [cite: 13, 15]
router.post('/create', auth, createPost);
router.get('/', auth, getPosts);
router.patch('/:id/react', auth, reactToPost);
router.delete('/:id', auth, deletePost);

module.exports = router;