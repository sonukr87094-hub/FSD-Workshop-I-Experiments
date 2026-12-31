
const fs = require("fs");

// 1. Create and write data into a file
fs.writeFileSync("student.txt", "Welcome to Node.js File Handling!\n");
console.log("File created and data written successfully.");

// 2. Read data from the file
const data = fs.readFileSync("student.txt", "utf8");
console.log("File Content:");
console.log(data);

// 3. Append data to the file
fs.appendFileSync("student.txt", "This is Experiment 02.\n");
console.log("Data appended successfully.");

// 4. Read updated content
const updatedData = fs.readFileSync("student.txt", "utf8");
console.log("Updated File Content:");
console.log(updatedData);

// 5. Rename the file
fs.renameSync("student.txt", "student-details.txt");
console.log("File renamed successfully.");

// 6. Delete the file
fs.unlinkSync("student-details.txt");
console.log("File deleted successfully.");
