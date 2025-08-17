import { prisma } from "@/lib/prisma";
import { registerUseCase } from "@/use-cases/register";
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

  try {
    await registerUseCase({
      name,
      email,
      password,
    });
  } catch (err) {
    return reply.status(409).send({ message: (err as Error).message });
  }

  return reply.status(201).send();
}
