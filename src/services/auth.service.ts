import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/user.repository';
import { UserAttributes } from '../types/user.types';
import ApiError from '../utils/ApiError';
import config from '../config';

type RegisterData = Omit<UserAttributes, 'id' | 'senha_hash'> & {
  password: string;
};
type RegisterResponse = Omit<UserAttributes, 'senha_hash'>;

type LoginData = Pick<RegisterData, 'email' | 'password'>;
type LoginResponse = {
  user: Omit<UserAttributes, 'senha_hash'>;
  token: string;
};

const authService = {
  async register(userData: RegisterData): Promise<RegisterResponse> {
    const { nome, email, password } = userData;

    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      throw new ApiError(409, 'Este e-mail já está em uso.');
    }

    const salt = await bcrypt.genSalt(config.bcrypt.saltRounds);
    const senha_hash = await bcrypt.hash(password, salt);

    const newUser = await userRepository.create({
      nome,
      email,
      senha_hash,
    });

    const { senha_hash: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  },

  async login(loginData: LoginData): Promise<LoginResponse> {
    const { email, password } = loginData;

    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new ApiError(401, 'Credenciais inválidas');
    }

    const isPasswordMatch = await bcrypt.compare(password, user.senha_hash);
    if (!isPasswordMatch) {
      throw new ApiError(401, 'Credenciais inválidas');
    }

    const { senha_hash: _, ...userWithoutPassword } = user;

    const token = jwt.sign(
      { id: user.id, email: user.email },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );

    return { user: userWithoutPassword, token };
  },
};

export default authService;
