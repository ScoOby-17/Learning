const express = require("express");
const mongoose = require("mongoose");
const app = express();
const path = require('path');
require("dotenv").config()
const userRoute = require("./router/User.js")
const connectDB = require("./config/connectDb.js")
connectDB()

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true })); 
app.use(express.json());  
app.use("/user",userRoute)

app.get("/",(req,res)=>{
    res.render("from.ejs")
})


app.post('/profile', upload.single('photo'), (req, res) => {
    console.log(req.body)
    res.send(req.file )
})

app.listen(3000,()=>{
    console.log("http://localhost:3000/")
})