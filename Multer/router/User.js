const express = require("express");
const mongoose = require("mongoose");
const router = express.Router()
const multer  = require('multer')
const {storage} = require("../config/cloudinary.js")
const upload = multer({ storage })

const {addUser , allUser} = require("../controler/post.js")

router.post("/adduser",upload.single('photo'),addUser)
router.get("/allUsers",allUser)

module.exports = router;