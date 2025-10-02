import { Router } from 'express';
import authController from '../controllers/auth.controller';
import validate from '../middlewares/validate.middleware';
import authValidation from '../validations/auth.validation';

const authRouter = Router();

authRouter.post(
  '/register',
  validate(authValidation.register),
  authController.register
);

authRouter.post('/login', validate(authValidation.login), authController.login);

export default authRouter;
