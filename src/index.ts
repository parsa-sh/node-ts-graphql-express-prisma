import express from "express";
import cors from "cors";
import "dotenv/config";

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { typeDefs } from "./schema.js";
import { resolvers } from "./resolvers.js";

const port = process.env.PORT || 6001;

async function start() {
  const app = express();
  app.use(
    cors({
      origin: "*",
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: true,
    })
  );

  app.use(express.json());

  const gqlServer = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: true,
  });
  await gqlServer.start();
  app.use("/graphql", expressMiddleware(gqlServer));
  app.listen(port, () => {
    console.log(`🚀 GraphQL running at http://localhost:${port}/graphql`);
    console.log(
      `📭 Apollo Sandbox: https://studio.apollographql.com/sandbox/explorer?endpoint=http://localhost:${port}/graphql`
    );
  });
}
start();
