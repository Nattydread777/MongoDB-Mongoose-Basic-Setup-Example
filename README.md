# MongoDB/Mongoose Basic Setup Example

This project demonstrates a basic Node.js setup for connecting to a local MongoDB database using Mongoose, defining data models, and seeding initial data.

---

## **Project Structure**

```
Week 1/
├── .env
├── db.js
├── seed.js
└── models/
    ├── user.js
    └── task.js
```

---

## **Setup Steps & Creation Order**

1. **Create the Project Folder**
   - Make a new folder for your project (e.g., `Week 1`).

2. **Initialize Node.js Project**
   - Run `npm init -y` in your project folder to create `package.json`.

3. **Install Dependencies**
   - Run:
     ```
     npm install mongoose dotenv
     ```

4. **Create `.env` File**
   - Add your MongoDB connection string:
     ```
     MONGODB_URI=mongodb://localhost:27017/mern-july
     ```

5. **Create `db.js` (Database Connection)**
   - Handles connecting to MongoDB using Mongoose and your `.env` settings.

6. **Create `models` Folder**
   - Inside, create `user.js` and `task.js` for your data schemas.

7. **Create `seed.js` (Seeding Script)**
   - Populates your database with initial data for testing.

8. **Run the Seeding Script**
   - In your terminal, run:
     ```
     node seed.js
     ```
   - Check for success messages and errors.

---

## **File-by-File Explanation**

### `.env`
Stores sensitive config (like DB connection string) outside your code for security and flexibility.

### `db.js`
Loads `.env` variables and connects to MongoDB using Mongoose. Exports the connection function and Mongoose instance for use elsewhere.

### `models/user.js`
Defines the structure for user data (`name`, `email`, `role`). Ensures data consistency and validation.

### `models/task.js`
Defines the structure for task data (`title`, `status`, `owner`). Uses enums for status to restrict allowed values.

### `seed.js`
Imports connection and models, connects to the database, clears old data, inserts sample users and tasks, and disconnects from the database when done.

---

## **Process Summary**

1. Start with `.env` and `db.js` (connection logic).
2. Create your models (`user.js`, `task.js`).
3. Write your seeding script (`seed.js`).
4. Run your seeding script (`node seed.js`).

---

## **Note: MongoDB vs JSON Files**

- **MongoDB:** Uses a running database server, schemas, and queries.
- **JSON files:** Are just flat files; you read/write them with Node.js’s `fs` module, no schemas or queries.

---

## **Example: Seeding Script (`seed.js`)**

```javascript
const { connectDB, mongoose } = require("./db");
const User = require("./models/user");
const Task = require("./models/task");

async function main() {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});

    await User.insertMany([
        { name: "Alice Bob", email: "alicebob@gmail.com", role: "admin" },
        { name: "Charlie David", email: "charliedavid@gmail.com", role: "user" },
        { name: "Eve Frank", email: "evefrank@gmail.com" },
    ]);

    await Task.insertMany([
        { title: "write proposal", status: "todo", owner: "Alice Bob" },
        { title: "Design Schema", status: "in_progress", owner: "Charlie David" },
        { title: "Website Design", status: "done", owner: "Eve Frank" },
    ]);

    console.log("Data populated");
    await mongoose.disconnect();
}

main();
```

---

## **Conclusion**

This setup is the foundation for any Node.js app using MongoDB and Mongoose.  
You can reuse this structure for other models and scripts as your project grows!
