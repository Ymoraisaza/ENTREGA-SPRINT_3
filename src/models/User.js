const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    name: {
    type: String,
    required: true
    },
    password: {
    type: String,
    required: true
    },
    role: {
    type: String,
    enum: ['student', 'teacher', 'researcher', 'admin'],
    default: 'student'
    },
    active: {
    type: Boolean,
    default: true
    }
});
module.exports = mongoose.model('User', UserSchema);