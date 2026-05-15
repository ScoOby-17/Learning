const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:String,
    bio:String,
    image:{
        url:String,
        filename:String
    }
})

module.exports = mongoose.model("User",userSchema)