const express = require('express');
const router = express.Router();
const { addComment } = require('../controller/comment.controller');
const auth = require('../middleware/auth.middleware');

router.post('/', auth, addComment);

module.exports = router;