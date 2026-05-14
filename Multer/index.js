const express = require("express");
const mongoose = require("mongoose");
const app = express();
const path = require('path');
const multer  = require('multer')
const {storage} = require("./config/cloudinary.js")
const upload = multer({ storage })
require("dotenv").config()

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true })); 
app.use(express.json());  

app.get("/",(req,res)=>{
    res.render("from.ejs")
})

app.post('/profile', upload.single('photo'), function (req, res, next) {
    console.log(req.body)
    res.send(req.file )
})

app.listen(3000,()=>{
    console.log("http://localhost:3000/")
})