const express = require('express');
const router = express.Router();
const { createGroup, getGroups, joinGroup } = require('../controller/group.controller');
const auth = require('../middleware/auth.middleware');

// IMPORTACIÓN SIN LLAVES
const checkRole = require('../middleware/role.middleware'); 


// Requisito: Solo docente e investigador [cite: 19, 65]
router.post('/create', auth, checkRole(['docente', 'investigador']), createGroup);
router.get('/', auth, getGroups); // Ver todos los grupos
router.post('/:id/join', auth, joinGroup); // Unirse a un grupo específico

module.exports = router;