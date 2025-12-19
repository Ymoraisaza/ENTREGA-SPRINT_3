const Event = require('../models/Event');

const createEvent = async (req, res) => {
    try {
        const { title, description, date } = req.body;
        const newEvent = new Event({
            title,
            description,
            date,
            organizer: req.user.id
        });
        await newEvent.save();
        res.status(201).json({ message: 'Evento creado exitosamente', event: newEvent });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const registerForEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Evento no encontrado' });

        if (event.attendees.includes(req.user.id)) {
            return res.status(400).json({ message: 'Ya estás inscrito en este evento' });
        }

        event.attendees.push(req.user.id);
        await event.save();
        res.json({ message: 'Inscripción exitosa', event });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createEvent, registerForEvent };