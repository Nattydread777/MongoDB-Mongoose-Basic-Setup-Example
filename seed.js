const {connectDB, mongoose} = require("./db"); //importing mongoose and connectDB function from db.js
const User = require("./models/user"); //importing User model
const Task = require("./models/task"); //importing Task model

async function main(){
    await connectDB(); //connecting to db

    //clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});  
    
    await User.insertMany([
        {name: "Alice Bob", email: " alicebob@gmail.com", role: "admin"},
        {name: "Charlie David", email: "charliedavid@gmail.com", role: "user"},
        {name: "Eve Frank", email: "evefrank@gmail.com"}, 
    ]);

    await Task.insertMany([
        {title: "write proposal", status: "todo", owner: "Alice Bob"},
        {title: "Design Schema", status: "in_progress", owner: "Charlie David"},
        {title: "Website Design", status: "done", owner: "Eve Frank"},
    ]);

    console.log("data populted");
    await mongoose.disconnect();
    }

    main();