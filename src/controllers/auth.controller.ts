import { Request, Response, NextFunction } from 'express';
import authService from '../services/auth.service';

const authController = {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const newUser = await authService.register(req.body);
      res.status(201).json(newUser);
    } catch (error) {
      next(error);
    }
  },
};

export default authController;
