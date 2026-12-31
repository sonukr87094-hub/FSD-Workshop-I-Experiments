# Experiment 08: MongoDB CRUD Operations Using mongosh

## Aim
To perform Create, Read, Update and Delete operations on student documents using MongoDB Shell.

## Software Required
- MongoDB Community Server
- MongoDB Shell (mongosh)
- Windows Command Prompt

## Database Details
- Database Name: StudentDB
- Collection Name: students_exp8

## Operations Performed

1. Connected to MongoDB using mongosh.
2. Switched to the StudentDB database.
3. Inserted five student documents using `insertMany()`.
4. Retrieved all student records using `find()`.
5. Retrieved students older than 20 using `$gt`.
6. Updated Rahul's age using `updateOne()` and `$set`.
7. Verified the updated document using `findOne()`.
8. Deleted Nikhil using `deleteOne()`.
9. Verified the four remaining student records.

## Steps to Run

1. Open Windows Command Prompt.
2. Connect to MongoDB using `mongosh`.
3. Execute `use StudentDB`.
4. Insert five student documents.
5. Execute read, update and delete operations.
6. Verify the final collection using `find()`.

## Result
Successfully performed Create, Read, Update and Delete operations on MongoDB student documents using mongosh.