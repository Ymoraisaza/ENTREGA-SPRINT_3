const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    content: { 
        type: String, 
        required: true 
    },
    author: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', // Conecta el post con el usuario que lo creó [cite: 75]
        required: true 
    },
    category: { 
        type: String, 
        enum: ['investigación', 'eventos', 'dudas académicas', 'recursos'], // Categorías obligatorias [cite: 17]
        required: true 
    },
    media: { 
        type: String // Para guardar la URL de una imagen o enlace 
    },
    reactions: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User' // Para registrar quién dio "me gusta" [cite: 16, 63]
    }],
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Post', postSchema);