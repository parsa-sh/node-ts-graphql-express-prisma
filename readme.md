# Node-TS-GraphQL-Express-Prisma

A simple **GraphQL API** built with **Node.js, TypeScript, Express, Apollo Server, Prisma ORM, and PostgreSQL**.  
Supports **Users** and **Posts** with one-to-many relations. Designed for learning GraphQL and testing queries locally.

---

### Features

- GraphQL queries and mutations for **Users** and **Posts**
- Nested relations (`User.posts` and `Post.user`)
- Prisma ORM for database management
- PostgreSQL database
- Fully typed with TypeScript
- CORS-enabled for testing with Postman or Apollo Studio
- Development server with hot reload via `tsx`

### Tech Stack

- Node.js + TypeScript
- Express.js
- Apollo Server v5
- Prisma ORM
- PostgreSQL
- tsx for development
- dotenv for environment variables

---

## Project Structure

```bash
node-ts-graphql-express-prisma/
├─ src/
│  ├─ index.ts       # Express + Apollo Server setup
│  ├─ schema.ts      # GraphQL type definitions
│  ├─ prisma.ts      # Prisma config
│  └─ resolvers.ts   # Query & mutation resolvers
├─ prisma/
│  └─ schema.prisma  # Prisma models & relations
├─ .env              # Environment variables
├─ package.json
├─ tsconfig.json
└─ README.md
```

## Installation

1. **Clone the repository**

```bash
git clone https://github.com/parsa-sh/node-ts-graphql-express-prisma.git
cd node-ts-graphql-express-prisma
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up PostgreSQL**  
   1 . Make sure PostgreSQL is installed and running  
   2 . Create a database

```bash
   CREATE DATABASE graphql
```

4.  **Create .env file**

```bash
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/graphql"
PORT=6000
```

- Replace USER and PASSWORD with your PostgreSQL credentials

5. **Generate Prisma client**

```bash
npx prisma generate
```

6. **Run database migration**

```bash
npx prisma migrate dev --name init
```

## Running the Server

- Development (hot reload)

```bash
npm run dev
```

- Production / manual run

```bash
npm run start
```

- Server will run at:

```bash
http://localhost:6000/graphql
```
