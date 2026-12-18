import type { Request, Response } from 'express';
import { usersService } from './users.service';
import {
  createUserSchema,
  listUsersQuerySchema,
  userEmailParamSchema,
} from './users.schemas';

export const usersController = {
  async list(req: Request, res: Response) {
    const query = listUsersQuerySchema.parse(req.query);
    res.json(await usersService.list(query));
  },

  async getByEmail(req: Request, res: Response) {
    const { email } = userEmailParamSchema.parse(req.params);
    console.log(email)
    res.json(await usersService.getByEmail(email));
  },

  async create(req: Request, res: Response) {
    const input = createUserSchema.parse(req.body);
    const user = await usersService.create(input);
    res.status(201).json(user);
  },

}
