require('dotenv').config();
const app = require('./app');
const mongoose = require('mongoose');

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT || 3000, () => {
        console.log('Server running on port 3000');
    });
    })
    .catch((err) => {
    console.error(err);
    });
