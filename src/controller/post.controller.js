const Post = require('../models/Post');

/* =========================
CREATE NEW POST
========================= */
const createPost = async (req, res) => {
    try {
        const { title, content, category, media } = req.body;

        // Validamos que los campos obligatorios existan
        if (!title || !content || !category) {
            return res.status(400).json({ message: 'Title, content and category are required' });
        }

        const newPost = new Post({
            title,
            content,
            category,
            media, // Aquí va el link de imagen o archivo [cite: 16]
            author: req.user.id // ID tomado automáticamente del Token JWT [cite: 57]
        });

        await newPost.save();
        res.status(201).json({
            message: 'Post created successfully',
            post: newPost
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Obtener todas las publicaciones para el muro
const getPosts = async (req, res) => {
    try {
        const { category } = req.query; // Leemos la categoría de la URL
        let filter = {};

        // Si el usuario envió una categoría, la agregamos al filtro
        if (category) {
            filter.category = category;
        }

        const posts = await Post.find(filter)
            .populate('author', 'name role')
            .sort({ createdAt: -1 });

        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// IMPORTANTE: Exportar la nueva función al final del archivo
module.exports = {
    createPost,
    getPosts // <-- Asegúrate de agregar esta línea
};
const reactToPost = async (req, res) => {
    try {
        const { id } = req.params; // ID del post
        const userId = req.user.id; // ID del usuario autenticado

        const post = await Post.findById(id);
        if (!post) return res.status(404).json({ message: 'Post not found' });

        // Verificamos si el usuario ya reaccionó
        const index = post.reactions.indexOf(userId);

        if (index === -1) {
            // No ha reaccionado: Agregar Like
            post.reactions.push(userId);
        } else {
            // Ya reaccionó: Quitar Like (Toggle)
            post.reactions.splice(index, 1);
        }

        await post.save();
        res.json({ message: 'Reaction updated', reactionsCount: post.reactions.length });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id);

        if (!post) return res.status(404).json({ message: 'Publicación no encontrada' });

        // El post puede ser borrado por su autor O por un administrador
        if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'No tienes permiso para eliminar esta publicación' });
        }

        await Post.findByIdAndDelete(id);
        res.json({ message: 'Publicación eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createPost,
    getPosts,
    reactToPost,
    deletePost
};