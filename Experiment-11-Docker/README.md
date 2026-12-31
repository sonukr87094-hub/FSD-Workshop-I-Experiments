# Experiment 11 – Dockerizing Node.js Application

## Aim
To create a Docker image for a Node.js application, run it inside a container locally, and connect it to MongoDB.

## Problem Statement
Write a Dockerfile for a Node.js application, build an image and run the container locally. Connect the application to MongoDB.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Docker
- Postman

## Procedure
1. Created a Dockerfile for the Node.js application.
2. Created a `.dockerignore` file to exclude unnecessary files.
3. Created a Docker network named `student-network`.
4. Started the MongoDB container using the `mongo:8` image.
5. Built the Node.js Docker image using `docker build`.
6. Ran the Student API container with environment variables and port mapping.
7. Connected the Node.js application to MongoDB.
8. Tested the API using a browser and Postman.
9. Checked container status and application logs.
10. Stopped and removed the containers after testing.

## Docker Commands Used

```bash
docker network create student-network

docker run -d --name student-mongodb --network student-network -p 27017:27017 mongo:8

docker build -t fsd-student-api .

docker run -d --name student-api --network student-network -p 3000:3000 -e MONGO_URI=mongodb://student-mongodb:27017/StudentDockerDB -e PORT=3000 fsd-student-api

docker ps

docker logs student-api

docker stop student-api student-mongodb

docker rm student-api student-mongodb

docker network rm student-network
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/students` | Add a student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Output
- Docker image built successfully.
- MongoDB container started successfully.
- Node.js API container started successfully.
- MongoDB connection verified.
- API tested using browser and Postman.

## Result
Successfully created and executed a Dockerized Node.js Student Management API connected to MongoDB. Verified the application, container status, and logs.