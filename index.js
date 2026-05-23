const express = require('express');
const mongoose = require('mongoose');

const PORT = 8000;

const app = express();

const connectionURL = 'mongodb://localhost:27017/todoDb';

mongoose
    .connect(connectionURL)
    .then(() => console.log("Database connected successfully"))
    .catch((err) => console.log(err));

app.set('view engine', 'ejs');

app.get('/', (req, res, next) => {
    try{
        res.render('index');
    }catch(err){
        res.status(500).json({message: err.message});
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});