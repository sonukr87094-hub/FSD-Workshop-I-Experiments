
// Experiment 08: MongoDB CRUD Operations

// Connect to StudentDB
use StudentDB

// CREATE: Insert five students
db.students_exp8.insertMany([
    { name: "Manish", age: 21, branch: "ECE" },
    { name: "Rahul", age: 19, branch: "CSE" },
    { name: "Aman", age: 22, branch: "IT" },
    { name: "Priyank", age: 20, branch: "ECE" },
    { name: "Nikhil", age: 23, branch: "CSE" }
]);

// READ: Display all students
db.students_exp8.find();

// READ: Find students older than 20
db.students_exp8.find({ age: { $gt: 20 } });

// UPDATE: Change Rahul's age
db.students_exp8.updateOne(
    { name: "Rahul" },
    { $set: { age: 21 } }
);

// VERIFY: Display updated Rahul record
db.students_exp8.findOne({ name: "Rahul" });

// DELETE: Remove Nikhil
db.students_exp8.deleteOne({ name: "Nikhil" });

// VERIFY: Display remaining records
db.students_exp8.find();
