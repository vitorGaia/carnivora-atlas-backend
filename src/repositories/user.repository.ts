import db from '../models';
import { UserAttributes } from '../types/user.types';

type UserCreationAttributes = Omit<UserAttributes, 'id'>;

const userRepository = {
  async create(userData: UserCreationAttributes): Promise<UserAttributes> {
    const newUser = await db.User.create(userData);
    return newUser.get({ plain: true });
  },

  async findByEmail(email: string): Promise<UserAttributes | null> {
    const user = await db.User.findOne({ where: { email } });
    return user ? user.get({ plain: true }) : null;
  },
};

export default userRepository;
