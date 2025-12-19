const Group = require('../models/Group');

// Función para crear un grupo nuevo
const createGroup = async (req, res) => {
    try {
        const { name, description, type } = req.body;

        const newGroup = new Group({
            name,
            description,
            type, // 'público' o 'privado'
            admin: req.user.id, // Se toma del token del docente/investigador
            members: [req.user.id] // El creador entra como primer miembro
        });

        await newGroup.save();
        res.status(201).json({
            message: 'Grupo académico creado con éxito',
            group: newGroup
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const getGroups = async (req, res) => {
    try {
        const groups = await Group.find().populate('admin', 'name role');
        res.json(groups);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Unirse a un grupo existente
const joinGroup = async (req, res) => {
    try {
        const { id } = req.params; // ID del grupo
        const userId = req.user.id; // ID del usuario que quiere entrar

        const group = await Group.findById(id);
        if (!group) return res.status(404).json({ message: 'Grupo no encontrado' });

        // Verificar si ya es miembro
        if (group.members.includes(userId)) {
            return res.status(400).json({ message: 'Ya eres miembro de este grupo' });
        }

        group.members.push(userId);
        await group.save();

        res.json({ message: 'Te has unido al grupo con éxito', group });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// No olvides actualizar el module.exports
module.exports = {
    createGroup,
    getGroups,
    joinGroup
};
