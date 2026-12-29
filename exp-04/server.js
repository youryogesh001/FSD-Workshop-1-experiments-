const express = require('express');
const { createHandler } = require('graphql-http/lib/use/express');
const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Query {
    hello: String
    student: Student
  }

  type Student {
    id: ID
    name: String
    course: String
  }
`);

const root = {
  hello: () => 'Hello from GraphQL API!',
  student: () => ({
    id: '101',
    name: 'Yogesh Tiwari',
    course: 'FSD Workshop-I',
  }),
};

const app = express();
const PORT = 4000;

app.all(
  '/graphql',
  createHandler({
    schema,
    rootValue: root,
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
});