import bcrypt from 'bcryptjs';
import userRepository from '../repositories/user.repository';
import { UserAttributes } from '../types/user.types';
import ApiError from '../utils/ApiError';

type RegisterData = Omit<UserAttributes, 'id' | 'senha_hash'> & {
  password: string;
};

type RegisterResponse = Omit<UserAttributes, 'senha_hash'>;

const authService = {
  async register(userData: RegisterData): Promise<RegisterResponse> {
    const { nome, email, password } = userData;

    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      throw new ApiError(409, 'Este e-mail já está em uso.');
    }

    const salt = await bcrypt.genSalt(10);
    const senha_hash = await bcrypt.hash(password, salt);

    const newUser = await userRepository.create({
      nome,
      email,
      senha_hash,
    });

    const { senha_hash: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  },
};

export default authService;
