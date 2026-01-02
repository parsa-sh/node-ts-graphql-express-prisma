export const typeDefs = `#graphql
type User {
    id:Int!
    name:String!
    email:String!
    posts:[Post!]!
}

type Post{
    id:Int!
    title:String!
    content:String!
    user:User!
}

type Query {
    users : [User!]!
    posts : [Post!]!
}

type Mutation {
    createUser(name:String!,email:String!):User!
    createPost(title:String!,content:String!,userId:Int):Post!
}
`;
