
// Experiment 07: MongoDB Database and Collection Setup

// 1. Switch to database
use StudentDB

// 2. Create collection
db.createCollection("students")

// 3. Insert student records
db.students.insertMany([
    { name: "Manish", rollNo: 101, branch: "ECE" },
    { name: "Rahul", rollNo: 102, branch: "CSE" },
    { name: "Aman", rollNo: 103, branch: "IT" }
])

// 4. Display databases
show dbs

// 5. Display collections
show collections

// 6. Display all student records
db.students.find()
