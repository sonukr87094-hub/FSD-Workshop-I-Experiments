
const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();

// Sample student data
let students = [
    { id: "1", name: "Manish", course: "ECE" },
    { id: "2", name: "Rahul", course: "CSE" }
];

// Define GraphQL schema
const schema = buildSchema(`
    type Student {
        id: ID!
        name: String!
        course: String!
    }

    type Query {
        students: [Student]
        student(id: ID!): Student
    }

    type Mutation {
        addStudent(name: String!, course: String!): Student
    }
`);

// Define resolver functions
const root = {
    students: () => students,

    student: ({ id }) => {
        return students.find(student => student.id === id);
    },

    addStudent: ({ name, course }) => {
        const newStudent = {
            id: String(students.length + 1),
            name: name,
            course: course
        };

        students.push(newStudent);
        return newStudent;
    }
};

// GraphQL endpoint
app.use("/graphql", graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log("GraphQL Server running at http://localhost:4000/graphql");
});
