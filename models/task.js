const {mongoose} = require("../db"); //importing mongoose from db.js
const {Schema} = mongoose; //destructuring SchemaTypes from mongoose

const taskSchema = new Schema({
    title: {type: String, required: true},
    status: {type: String, enum: ["todo", "in_progress", "done"], default: "todo"},
    owner: String,
}, {timestamps: true});

const Task = mongoose.model("Task", taskSchema); //creating model

module.exports = Task; //exporting the model