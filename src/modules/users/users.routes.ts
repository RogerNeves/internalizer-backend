import { Router } from 'express';
import { db } from '../../prisma/db';

export const usersRouter = Router();

usersRouter.get('/', async (_req, res) => {
  const users = await db.orm.public.User.all();
  console.log(users)
  res.json(users);
});