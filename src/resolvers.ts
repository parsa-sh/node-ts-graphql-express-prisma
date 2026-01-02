import { prisma } from "./prisma.js";

export const resolvers = {
  Query: {
    users: () => {
      return prisma.user.findMany({ include: { posts: true } });
    },
    posts: () => {
      return prisma.post.findMany({ include: { user: true } });
    },
  },
  Mutation: {
    createUser: (_: any, args: { name: string; email: string }) => {
      return prisma.user.create({
        data: {
          name: args.name,
          email: args.email,
        },
      });
    },
    createPost: (
      _: any,
      args: { title: string; content: string; userId: number }
    ) => {
      return prisma.post.create({
        data: {
          title: args.title,
          content: args.content,
          userId: args.userId,
        },
      });
    },
  },
};
