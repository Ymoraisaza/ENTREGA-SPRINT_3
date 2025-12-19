const Comment = require('../models/Comment');

const addComment = async (req, res) => {
    try {
        const { content, postId } = req.body;

        const newComment = new Comment({
            content,
            post: postId,
            author: req.user.id // ID del usuario autenticado
        });

        await newComment.save();
        res.status(201).json({ message: 'Comment added', comment: newComment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { addComment };