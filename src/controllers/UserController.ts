import { Request, Response } from "express";
import { AppDataSource } from "../database/data-source";
import { User } from "../entities/User";
import { AppError } from "../errors/AppError";
import { z } from "zod";

export class UserController {
  async create(req: Request, res: Response) {
    const userSchema = z.object({
      name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
      email: z.string().email("E-mail inválido"),
      age: z.number().min(1, "A idade deve ser maior que 0"),
    });

    const { name, email, age } = userSchema.parse(req.body);

    const userRepository = AppDataSource.getRepository(User);

    const userExists = await userRepository.findOneBy({ email });

    if (userExists) {
      throw new AppError("Este e-mail já está em uso", 409);
    }

    const user = userRepository.create({
      name,
      email,
      age,
    });

    await userRepository.save(user);

    return res.status(201).json(user);
  }

  async list(req: Request, res: Response) {
    const userRepository = AppDataSource.getRepository(User);
    const users = await userRepository.find();

    return res.status(200).json(users);
  }

  async show(req: Request, res: Response) {
    const { id } = req.params;
    const userRepository = AppDataSource.getRepository(User);

    const user = await userRepository.findOneBy({ id });

    if (!user) {
      throw new AppError("Usuário não encontrado", 404);
    }

    return res.status(200).json(user);
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const userSchema = z.object({
      name: z.string().min(3).optional(),
      email: z.string().email().optional(),
      age: z.number().min(1).optional(),
    });

    const data = userSchema.parse(req.body);

    const userRepository = AppDataSource.getRepository(User);

    const user = await userRepository.findOneBy({ id });

    if (!user) {
      throw new AppError("Usuário não encontrado", 404);
    }

    if (data.email && data.email !== user.email) {
      const emailExists = await userRepository.findOneBy({ email: data.email });
      if (emailExists) {
        throw new AppError("Este e-mail já está em uso", 409);
      }
    }

    Object.assign(user, data);

    await userRepository.save(user);

    return res.status(200).json(user);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    const userRepository = AppDataSource.getRepository(User);

    const user = await userRepository.findOneBy({ id });

    if (!user) {
      throw new AppError("Usuário não encontrado", 404);
    }

    await userRepository.remove(user);

    return res.status(204).send();
  }
}
