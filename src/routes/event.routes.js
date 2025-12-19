const express = require('express');
const router = express.Router();
const { createEvent, registerForEvent } = require('../controller/event.controller');
const auth = require('../middleware/auth.middleware');
const checkRole = require('../middleware/role.middleware');

// Crear evento (Solo docentes/investigadores)
router.post('/create', auth, checkRole(['docente', 'investigador']), createEvent);

// Inscribirse (Todos los usuarios)
router.post('/:id/register', auth, registerForEvent);

module.exports = router;