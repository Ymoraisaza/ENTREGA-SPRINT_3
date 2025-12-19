const express = require('express');
const cors = require('cors');
const helmet = require('helmet');



const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'EduConnect API running' });
});
const commentRoutes = require('./routes/comment.routes');
const postRoutes = require('./routes/post.routes'); // <-- AGREGAR ESTA LÍNEA
const userRoutes = require('./routes/user.routes');
const groupRoutes = require('./routes/group.routes');
const eventRoutes = require('./routes/event.routes');
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes); 
console.log("Rutas de usuario cargadas correctamente"); // Agrega esta línea
app.use('/api/users', userRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/events', eventRoutes);



module.exports = app;