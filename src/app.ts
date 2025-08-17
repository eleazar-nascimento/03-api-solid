import fastify from "fastify";
import { prisma } from "./lib/prisma";
import z from "zod";

export const app = fastify()

app.post("/users", async (request, reply) => {
  const registerBodySchema = z.object({
    email: z.email(),
    password: z.string().min(8),
    name: z.string().min(1),

  });

  const { name, email, password } = registerBodySchema.parse(request.body);

  await prisma.user.create({
    data: {
      name,
      email,
      password_hash: password
    },
  });

  return reply.status(201).send();
})