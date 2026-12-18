import { ConflictError, NotFoundError } from '../../shared/errors';
import { usersRepository } from './users.repository';
import type {
  CreateUserInput,
  ListUsersQuery,
} from './users.schemas'

export const usersService = {
  async list({ limit, offset }: ListUsersQuery) {
    const { items, total } = await usersRepository.findMany(limit, offset);
    return { data: items, meta: { total, limit, offset } };
  },

  async getByEmail(email: string) {
    const user = await usersRepository.findByEmail(email);
    console.log(user)
    if (!user) throw new NotFoundError('User not found');
    return user;
  },

  async create(input: CreateUserInput) {
    const existing = await usersRepository.findByEmail(input.email);
    if (existing) throw new ConflictError('Email already in use');

    return usersRepository.create(input);
  },
}