import { Router } from 'express';
import { usersController } from './users.controller';

export const usersRouter = Router();

usersRouter.get('/', usersController.list);
usersRouter.get('/:email', usersController.getByEmail);
usersRouter.post('/', usersController.create);