import { db } from '../../prisma/db';
import { CreateUserInput } from './users.schemas';

const User = db.orm.public.User;

export const usersRepository = {
  async findMany(limit: number, offset: number) {
    const [items, stats] = await Promise.all([
      User.orderBy((u) => u.id.asc()).limit(limit).offset(offset).all(),
      User.aggregate((agg) => ({ total: agg.count() })),
    ]);
    return { items, total: stats.total };
  },

  findAll: () => User.all(),
  findByEmail: (email: string) =>
    User.whereUnique({ email }).first(),
  create: (user: CreateUserInput) => User.create(user),
  delete: (email: string) => User.whereUnique({ email }).delete()
  // create/update/delete: use the methods from the sample code
  // your scaffold generated or the ORM client reference
};