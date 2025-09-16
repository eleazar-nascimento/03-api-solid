import { PrismaUsersRepository } from "@/repositories/prisma-users-repository";
import { Register } from "@/use-cases/register";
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
    const prismaUsersRepository = new PrismaUsersRepository
    const registerUseCase = new Register(prismaUsersRepository)

    await registerUseCase.execute({
      name,
      email,
      password,
    });
  } catch (err) {
    return reply.status(409).send({ message: (err as Error).message });
  }

  return reply.status(201).send();
}
