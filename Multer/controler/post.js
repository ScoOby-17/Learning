const express = require("express");
const mongoose = require("mongoose");
const User = require("../models/user.js")

module.exports.addUser = async(req,res)=>{
    const { name , bio } = req.body;
    const { path : url , filename} = req.file;

    const user = new User({
        name,
        bio,
        image: {
            url,
            filename
        }
    });

    await user.save();
    res.redirect("/user/allUsers")
}

module.exports.allUser = async(req,res)=>{
    const users = await User.find({})
    res.render("allUsers.ejs" , {users})
}

