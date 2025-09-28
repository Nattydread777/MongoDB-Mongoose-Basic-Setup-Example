const { mongoose } = require("../db"); //importing mongoose from db.js
const {Schema} = mongoose; //destructuring SchemaTypes from mongoose

const userSchema = new Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    role: {type: String, default: "user"},
}, {timestamps: true});

const User = mongoose.model("User", userSchema); //creating model

module.exports = User; //exporting the model