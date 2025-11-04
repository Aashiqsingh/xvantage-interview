const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const cors = require('cors');
app.use(cors());


const contactRoutes = require('./routes/contactRoutes')
app.use('/contact',contactRoutes)


mongoose.connect("mongodb://127.0.0.1:27017/xvantageInterview").then(()=>{
    console.log("Connected to MongoDB")
}).catch((err)=>{
    console.log("Failed to connect to MongoDB", err)
})

const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
