const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, default: 'Virtual' }, // Requerimiento: eventos virtuales [cite: 21]
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // Lista de inscritos 
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);