const { connectDB, mongoose } = require("./db"); //importing mongoose and connectDB function from db.js
const User = require("./models/user"); //importing User model
const Task = require("./models/task"); //importing Task model   

async function main() {
    await connectDB(); //connecting to db 

    //CREATE
    const john = await User.create({ name: "John Doe", email: "johndoe@gmail.com" }); 
    console.log("User created: ", john);


    //READ
    const users = await User.find.select(" name email ");
    console.log("All users: ", users);

    // //UPDATE
    await User.updateOne({ email: "johndoe@gmail.com" }, { role: "admin" });
    console.log("User updated");

    //DELETE
      await User.deleteOne({ email: "johndoe@gmail.com" });
      console.log("User deleted");

    //AGGREGATION
    const byStatus = await Task.aggregate([
        { $group: { _id: "$status", total: { $sum: 1 } } }
    ]);
    console.log("Tasks by status: ", byStatus);

    await mongoose.disconnect(); //disconnecting from db
}
main();