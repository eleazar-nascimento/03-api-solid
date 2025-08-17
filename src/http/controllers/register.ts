import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";
import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";

export async function register(request: FastifyRequest, reply: FastifyReply) {
  const registerBodySchema = z.object({
    email: z.email(),
    password: z.string().min(8),
    name: z.string().min(1),

  });

  const { name, email, password } = registerBodySchema.parse(request.body);

  const password_hash = await hash(password, 6);

  const userWithSameEmail = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  
  if (userWithSameEmail) {
    return reply.status(409).send({
      message: "User already exists with this email",
    });
  }

  await prisma.user.create({
    data: {
      name,
      email,
      password_hash
    },
  });

  return reply.status(201).send();
}
